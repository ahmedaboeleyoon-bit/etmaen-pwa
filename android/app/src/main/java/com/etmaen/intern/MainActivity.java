package com.etmaen.intern;

import android.os.Bundle;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(EtmaenAlarmPlugin.class);
        super.onCreate(savedInstanceState);
    }
}
