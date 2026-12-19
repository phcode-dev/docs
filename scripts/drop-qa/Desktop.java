// Native pointer, keyboard and screen capture for the isolated, disposable CI desktop.
// The Node driver controls the actions and verifies the saved file.
import java.awt.*;
import java.awt.event.*;
import java.awt.datatransfer.StringSelection;
import java.io.*;
import java.nio.file.*;
import javax.imageio.ImageIO;

class Desktop {
    static Robot r, camera;
    static Rectangle rect;
    static volatile boolean active;
    static File out = new File("results");
    static PrintWriter log;
    static long t0;
    static void trace(String s) {
        log.println((System.currentTimeMillis()-t0)+" "+s);
        log.flush();
    }
    static void hold(long duration) throws Exception {Thread.sleep(duration);}
    static void move(int x,int y,int ms) throws Exception {
        Point p=MouseInfo.getPointerInfo().getLocation();
        trace("move "+p.x+" "+p.y+" "+x+" "+y+" "+ms);
        long start=System.nanoTime();
        while(true){
            double a=ms==0?1:Math.min(1,(System.nanoTime()-start)/1e6/ms);
            double b=a*a*(3-2*a);
            r.mouseMove((int)Math.round(p.x+(x-p.x)*b),(int)Math.round(p.y+(y-p.y)*b));
            if(a==1)break;
            hold(13);
        }
    }
    static void key(String names) throws Exception {
        String[] keys=names.split("\\+"); int[] a=new int[keys.length];
        for(int i=0;i<keys.length;i++){
            a[i]=KeyEvent.class.getField("VK_"+keys[i]).getInt(null);
            r.keyPress(a[i]);hold(35);
        }
        for(int i=keys.length-1;i>=0;i--){r.keyRelease(a[i]);hold(25);}
    }
    static void advanceTour() throws Exception {
        java.awt.image.BufferedImage img=r.createScreenCapture(rect);
        int last=-1,right=0;
        for(int y=30;y<360;y++){
            int run=0;
            for(int x=0;x<img.getWidth();x++){
                Color col=new Color(img.getRGB(x,y));
                if(col.getRed()<88 && col.getGreen()>70 && col.getGreen()<167 && col.getBlue()>194){
                    if(++run>153){last=y;right=x;}
                }else run=0;
            }
        }
        if(last<0)return;
        move(right-38,last-23,215);hold(230);
        r.mousePress(InputEvent.BUTTON1_DOWN_MASK);hold(70);r.mouseRelease(InputEvent.BUTTON1_DOWN_MASK);
    }
    static void grab() {
        File folder=new File(out,"frames");folder.mkdir();
        try (PrintWriter times=new PrintWriter(new File(out,"frames.txt"))){
            for(int i=0;i<1200&&active;i++){
                long began=System.currentTimeMillis();
                java.awt.image.BufferedImage img=camera.createScreenCapture(rect);
                long ts=(began+System.currentTimeMillis())/2-t0;
                ImageIO.write(img,"png",new File(folder,i+".png"));
                times.println(i+" "+ts);times.flush();
                hold(Math.max(1,41-(System.currentTimeMillis()-began)));
            }
        }catch(Exception e){e.printStackTrace();}
    }
    public static void main(String[] args) throws Exception{
        r=new Robot();camera=new Robot();
        rect=new Rectangle(Toolkit.getDefaultToolkit().getScreenSize());
        System.out.println(rect);out.mkdirs();
        ImageIO.setUseCache(false);
        log=new PrintWriter(new File(out,"motion.txt"));t0=System.currentTimeMillis();
        Thread rec=new Thread(Desktop::grab);
        for(String s:Files.readAllLines(Paths.get("actions.txt"))){
            String[] f=s.split(" ");
            trace(s);
            switch(f[0]){
                case "start":active=true;rec.start();break;
                case "tour":advanceTour();break;
                case "stop":active=false;rec.join();break;
                case "right":Point rp=MouseInfo.getPointerInfo().getLocation();trace("rightdown "+rp.x+" "+rp.y);r.mousePress(InputEvent.BUTTON3_DOWN_MASK);hold(85);r.mouseRelease(InputEvent.BUTTON3_DOWN_MASK);break;
                case "press":r.mousePress(InputEvent.BUTTON1_DOWN_MASK);break;
                case "release":r.mouseRelease(InputEvent.BUTTON1_DOWN_MASK);break;
                case "key":key(f[1]);break;
                case "set": Toolkit.getDefaultToolkit().getSystemClipboard().setContents(new StringSelection(s.substring(4)),null);break;
                case "write":for(char c:f[1].toUpperCase().toCharArray()){key(""+c);hold(115);}break;
                case "wait":hold(Integer.parseInt(f[1]));break;
                case "cursor":move(Integer.parseInt(f[1]),Integer.parseInt(f[2]),Integer.parseInt(f[3]));break;
                case "click":case "double":
                    for(int k=0;k<(f[0].equals("click")?1:2);k++){
                        Point p=MouseInfo.getPointerInfo().getLocation();trace("down "+p.x+" "+p.y);
                        r.mousePress(InputEvent.BUTTON1_DOWN_MASK);hold(62);r.mouseRelease(InputEvent.BUTTON1_DOWN_MASK);hold(81);
                    }break;
                case "snap":ImageIO.write(r.createScreenCapture(rect),"png",new File(out,f[1]+".png"));break;
                default:throw new Exception("Unknown capture action "+s);
            }
        }
        log.close();System.exit(0);
    }
}
