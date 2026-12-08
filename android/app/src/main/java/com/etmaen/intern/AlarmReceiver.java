package com.etmaen.intern;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import androidx.core.content.ContextCompat;

public class AlarmReceiver extends BroadcastReceiver {
    public static final String ACTION_RING_ALARM = "com.etmaen.intern.ACTION_RING_ALARM";
    public static final String ACTION_STOP_ALARM = "com.etmaen.intern.ACTION_STOP_ALARM";

    @Override
    public void onReceive(Context context, Intent intent) {
        if (intent == null || intent.getAction() == null) return;
        String action = intent.getAction();

        if (ACTION_STOP_ALARM.equals(action)) {
            context.stopService(new Intent(context, AlarmSoundService.class));
            return;
        }

        if (Intent.ACTION_BOOT_COMPLETED.equals(action)) {
            SharedPreferences prefs = context.getSharedPreferences(EtmaenAlarmPlugin.PREFS_NAME, Context.MODE_PRIVATE);
            if (prefs.getBoolean("enabled", false)) {
                int hour = prefs.getInt("hour", 21);
                int minute = prefs.getInt("minute", 0);
                String title = prefs.getString("title", "حان وقت جرعة اطمئن ⏰");
                String body = prefs.getString("body", "ليطمئن قلبك — 10 دقايق تفرق معاك في الاستقبال");
                EtmaenAlarmPlugin.scheduleInternal(context, hour, minute, title, body);
            }
            return;
        }

        if (ACTION_RING_ALARM.equals(action)) {
            String title = intent.getStringExtra("title");
            String body = intent.getStringExtra("body");

            Intent serviceIntent = new Intent(context, AlarmSoundService.class);
            serviceIntent.putExtra("title", title);
            serviceIntent.putExtra("body", body);
            ContextCompat.startForegroundService(context, serviceIntent);

            // Re-schedule automatically for tomorrow at the exact same HH:MM
            SharedPreferences prefs = context.getSharedPreferences(EtmaenAlarmPlugin.PREFS_NAME, Context.MODE_PRIVATE);
            if (prefs.getBoolean("enabled", false)) {
                int hour = prefs.getInt("hour", 21);
                int minute = prefs.getInt("minute", 0);
                EtmaenAlarmPlugin.scheduleInternal(
                    context,
                    hour,
                    minute,
                    title != null ? title : "حان وقت جرعة اطمئن ⏰",
                    body != null ? body : "ليطمئن قلبك — 10 دقايق تفرق معاك في الاستقبال"
                );
            }
        }
    }
}
