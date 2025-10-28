package com.sagungautam.capacitor.health.sync;

import com.getcapacitor.Logger;

public class CapacitorHealthSync {

    public String echo(String value) {
        Logger.info("Echo", value);
        return value;
    }
}
