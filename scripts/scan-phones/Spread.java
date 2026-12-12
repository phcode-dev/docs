package dev.phcode.touch;

import android.app.Instrumentation;
import android.app.UiAutomation;
import android.os.Bundle;
import android.os.SystemClock;
import android.view.InputDevice;
import android.view.MotionEvent;

// Android's shell tap command cannot issue simultaneous contacts. This small
// test input driver emits only the two fingertips on the local emulator.
public class Spread extends Instrumentation {
    private Bundle args;
    public void onCreate(Bundle args) { super.onCreate(args); this.args=args; start(); }
    private long t;
    private UiAutomation ui;
    private void send(int action,int n,float x,float y,float r){
        MotionEvent.PointerProperties[] ids = new MotionEvent.PointerProperties[n];
        MotionEvent.PointerCoords[] coords = new MotionEvent.PointerCoords[n];
        for(int i=0;i<n;i++){
            ids[i]=new MotionEvent.PointerProperties();
            ids[i].id=i; ids[i].toolType=MotionEvent.TOOL_TYPE_FINGER;
            coords[i]=new MotionEvent.PointerCoords();
            coords[i].x=x+(i==0?-r:r); coords[i].y=y;
            coords[i].pressure=1; coords[i].size=0.04f;
        }
        MotionEvent e=MotionEvent.obtain(t,SystemClock.uptimeMillis(),action,n,ids,coords,0,0,1,1,0,0,InputDevice.SOURCE_TOUCHSCREEN,0);
        if (!ui.injectInputEvent(e,true)) throw new IllegalStateException("Touch rejected "+action);
        e.recycle();
    }
    public void onStart() {
        ui=getUiAutomation();
        int x=Integer.parseInt(args.getString("x")), y=Integer.parseInt(args.getString("y"));
        float a=Float.parseFloat(args.getString("a")), b=Float.parseFloat(args.getString("b"));
        if ("double".equals(args.getString("type"))) {
            for(int j=0;j<2;j++) {
                t=SystemClock.uptimeMillis();
                send(MotionEvent.ACTION_DOWN,1,x,y,0);
                SystemClock.sleep(33);
                send(MotionEvent.ACTION_UP,1,x,y,0);
                SystemClock.sleep(61);
            }
            finish(0,new Bundle());return;
        }
        t=SystemClock.uptimeMillis();
        send(MotionEvent.ACTION_DOWN,1,x,y,a);
        SystemClock.sleep(60);
        send(MotionEvent.ACTION_POINTER_DOWN|(1<<8),2,x,y,a);
        SystemClock.sleep(60);
        for(int j=0;j<=19;j++) {
            float frac=(float)(0.5-0.5*Math.cos(Math.PI*j/19));
            send(MotionEvent.ACTION_MOVE,2,x,y,a+(b-a)*frac);
            SystemClock.sleep(46);
        }
        SystemClock.sleep(75);
        send(MotionEvent.ACTION_POINTER_UP|(1<<8),2,x,y,b);
        send(MotionEvent.ACTION_UP,1,x,y,b);
        finish(0,new Bundle());
    }
}
