package com.etmaen.intern;

import android.Manifest;
import android.app.AlarmManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.os.Build;
import androidx.core.app.ActivityCompat;
import androidx.core.content.ContextCompat;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.util.Calendar;

@CapacitorPlugin(name = "EtmaenAlarm")
public class EtmaenAlarmPlugin extends Plugin {
    public static final String PREFS_NAME = "etmaen_native_alarm_prefs";
    private static final int ALARM_REQ_CODE = 41730;
    private static final int NOTIF_PERM_REQ_CODE = 41731;

    @PluginMethod
    public void requestPermissions(PluginCall call) {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            if (ContextCompat.checkSelfPermission(getContext(), Manifest.permission.POST_NOTIFICATIONS)
                != PackageManager.PERMISSION_GRANTED) {
                if (getActivity() != null) {
                    ActivityCompat.requestPermissions(
                        getActivity(),
                        new String[]{Manifest.permission.POST_NOTIFICATIONS},
                        NOTIF_PERM_REQ_CODE
                    );
                }
            }
        }
        JSObject ret = new JSObject();
        ret.put("granted", true);
        call.resolve(ret);
    }

    @PluginMethod
    public void scheduleDailyAlarm(PluginCall call) {
        int hour = call.getInt("hour", 21);
        int minute = call.getInt("minute", 0);
        String title = call.getString("title", "حان وقت جرعة اطمئن ⏰");
        String body = call.getString("body", "ليطمئن قلبك — 10 دقايق تفرق معاك في الاستقبال");

        Context ctx = getContext();
        SharedPreferences prefs = ctx.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
        prefs.edit()
            .putBoolean("enabled", true)
            .putInt("hour", hour)
            .putInt("minute", minute)
            .putString("title", title)
            .putString("body", body)
            .apply();

        long triggerAtMillis = scheduleInternal(ctx, hour, minute, title, body);

        JSObject ret = new JSObject();
        ret.put("scheduled", true);
        ret.put("triggerAtMillis", triggerAtMillis);
        call.resolve(ret);
    }

    @PluginMethod
    public void cancelAlarm(PluginCall call) {
        Context ctx = getContext();
        ctx.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
            .edit()
            .putBoolean("enabled", false)
            .apply();

        AlarmManager alarmManager = (AlarmManager) ctx.getSystemService(Context.ALARM_SERVICE);
        if (alarmManager != null) {
            Intent intent = new Intent(ctx, AlarmReceiver.class);
            intent.setAction(AlarmReceiver.ACTION_RING_ALARM);
            PendingIntent pi = PendingIntent.getBroadcast(
                ctx,
                ALARM_REQ_CODE,
                intent,
                PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE
            );
            alarmManager.cancel(pi);
        }

        ctx.stopService(new Intent(ctx, AlarmSoundService.class));

        JSObject ret = new JSObject();
        ret.put("cancelled", true);
        call.resolve(ret);
    }

    @PluginMethod
    public void startLoudRing(PluginCall call) {
        Context ctx = getContext();
        Intent serviceIntent = new Intent(ctx, AlarmSoundService.class);
        serviceIntent.putExtra("title", "تجربة صوت منبه اطمئن ⏰");
        serviceIntent.putExtra("body", "منبه المذاكرة يعمل بصوت عالٍ وجاهز للتنبيه");
        ContextCompat.startForegroundService(ctx, serviceIntent);

        JSObject ret = new JSObject();
        ret.put("ringing", true);
        call.resolve(ret);
    }

    @PluginMethod
    public void stopRinging(PluginCall call) {
        getContext().stopService(new Intent(getContext(), AlarmSoundService.class));
        JSObject ret = new JSObject();
        ret.put("stopped", true);
        call.resolve(ret);
    }

    public static long scheduleInternal(Context ctx, int hour, int minute, String title, String body) {
        Calendar cal = Calendar.getInstance();
        cal.set(Calendar.HOUR_OF_DAY, hour);
        cal.set(Calendar.MINUTE, minute);
        cal.set(Calendar.SECOND, 0);
        cal.set(Calendar.MILLISECOND, 0);

        if (cal.getTimeInMillis() <= System.currentTimeMillis() + 5000L) {
            cal.add(Calendar.DAY_OF_YEAR, 1);
        }

        long triggerAtMillis = cal.getTimeInMillis();
        AlarmManager alarmManager = (AlarmManager) ctx.getSystemService(Context.ALARM_SERVICE);
        if (alarmManager == null) return triggerAtMillis;

        Intent alarmIntent = new Intent(ctx, AlarmReceiver.class);
        alarmIntent.setAction(AlarmReceiver.ACTION_RING_ALARM);
        alarmIntent.putExtra("title", title);
        alarmIntent.putExtra("body", body);

        PendingIntent alarmPi = PendingIntent.getBroadcast(
            ctx,
            ALARM_REQ_CODE,
            alarmIntent,
            PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE
        );

        Intent showIntent = new Intent(ctx, MainActivity.class);
        PendingIntent showPi = PendingIntent.getActivity(
            ctx,
            ALARM_REQ_CODE + 1,
            showIntent,
            PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE
        );

        try {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S && !alarmManager.canScheduleExactAlarms()) {
                alarmManager.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, triggerAtMillis, alarmPi);
            } else {
                AlarmManager.AlarmClockInfo info = new AlarmManager.AlarmClockInfo(triggerAtMillis, showPi);
                alarmManager.setAlarmClock(info, alarmPi);
            }
        } catch (SecurityException se) {
            alarmManager.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, triggerAtMillis, alarmPi);
        }

        return triggerAtMillis;
    }
}
