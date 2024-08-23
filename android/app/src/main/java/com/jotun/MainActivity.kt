package com.thejotunway

import android.os.Bundle
import com.facebook.react.ReactActivity
import com.facebook.react.ReactActivityDelegate
import com.facebook.react.defaults.DefaultNewArchitectureEntryPoint.fabricEnabled
import com.facebook.react.defaults.DefaultReactActivityDelegate

import android.content.Intent
import android.content.res.Configuration

import android.app.Application
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch

import com.onesignal.OneSignal
import com.onesignal.debug.LogLevel

// react-native-splash-screen >= 0.3.1
import org.devio.rn.splashscreen.SplashScreen; // here

import androidx.core.view.WindowCompat;


class MainActivity : ReactActivity() {
  
  override fun onConfigurationChanged(newConfig: Configuration) {
    super.onConfigurationChanged(newConfig)
    val intent = Intent("onConfigurationChanged")
    intent.putExtra("newConfig", newConfig)
    sendBroadcast(intent)
  }

 override fun onCreate(savedInstanceState: Bundle?) {
    SplashScreen.show(this,true); // here
    super.onCreate(null)

    // Verbose Logging set to help debug issues, remove before releasing your app.
    OneSignal.Debug.logLevel = LogLevel.VERBOSE

    // OneSignal Initialization
    OneSignal.initWithContext(this, "dbe83d25-5693-4ff1-a998-0531fed0d704")

    // requestPermission will show the native Android notification permission prompt.
    // NOTE: It's recommended to use a OneSignal In-App Message to prompt instead.
    CoroutineScope(Dispatchers.IO).launch {
       OneSignal.Notifications.requestPermission(true)
    }
  }

  
 
  /**
   * Returns the name of the main component registered from JavaScript. This is used to schedule
   * rendering of the component.
   */
  override fun getMainComponentName(): String = "jotun"


 

  /**
   * Returns the instance of the [ReactActivityDelegate]. We use [DefaultReactActivityDelegate]
   * which allows you to enable New Architecture with a single boolean flags [fabricEnabled]
   */
  override fun createReactActivityDelegate(): ReactActivityDelegate =
      DefaultReactActivityDelegate(this, mainComponentName, fabricEnabled)
      
}
