package bg.antiradar.app;

import android.media.AudioAttributes;
import android.media.SoundPool;
import android.os.Handler;
import android.os.Looper;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.util.HashMap;
import java.util.Map;

/**
 * Radar-detector style beeping driven by a native timer, so it keeps a steady rhythm
 * even while Waze is in front and the WebView's JavaScript timers are throttled.
 */
@CapacitorPlugin(name = "Beeper")
public class BeeperPlugin extends Plugin {
    private SoundPool pool;
    private final Map<String, Integer> sounds = new HashMap<>();
    private final Handler handler = new Handler(Looper.getMainLooper());
    private Runnable task;
    private volatile float volume = 0.8f;

    @Override
    public void load() {
        AudioAttributes attrs = new AudioAttributes.Builder()
                .setUsage(AudioAttributes.USAGE_ASSISTANCE_NAVIGATION_GUIDANCE)
                .setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION)
                .build();
        pool = new SoundPool.Builder().setMaxStreams(4).setAudioAttributes(attrs).build();
        for (String name : new String[] {"b1", "hi", "lo"}) {
            try {
                sounds.put(name, pool.load(getContext().getAssets().openFd("public/snd/" + name + ".wav"), 1));
            } catch (Exception ignored) {
            }
        }
    }

    @PluginMethod
    public void start(PluginCall call) {
        final int interval = Math.max(80, call.getInt("interval", 1000));
        final String first = call.getString("sound", "b1");
        final String second = call.getString("alt", null);
        Double v = call.getDouble("volume");
        if (v != null) volume = (float) Math.max(0, Math.min(1, v));
        stopTask();
        task = new Runnable() {
            private boolean flip = false;

            @Override
            public void run() {
                String name = (second != null && flip) ? second : first;
                flip = !flip;
                Integer id = sounds.get(name);
                if (id != null && pool != null) pool.play(id, volume, volume, 1, 0, 1f);
                handler.postDelayed(this, interval);
            }
        };
        handler.post(task);
        call.resolve();
    }

    @PluginMethod
    public void stop(PluginCall call) {
        stopTask();
        call.resolve();
    }

    @PluginMethod
    public void setVolume(PluginCall call) {
        Double v = call.getDouble("volume");
        if (v != null) volume = (float) Math.max(0, Math.min(1, v));
        call.resolve();
    }

    private void stopTask() {
        if (task != null) {
            handler.removeCallbacks(task);
            task = null;
        }
    }

    @Override
    protected void handleOnDestroy() {
        stopTask();
        if (pool != null) {
            pool.release();
            pool = null;
        }
    }
}
