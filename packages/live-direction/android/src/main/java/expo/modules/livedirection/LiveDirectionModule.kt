package expo.modules.livedirection

import android.view.View
import android.view.ViewGroup
import com.facebook.react.ReactRootView
import com.facebook.react.bridge.UiThreadUtil
import com.facebook.react.modules.i18nmanager.I18nUtil
import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition

/**
 * Applies a layout direction to the running React surface.
 *
 * ReactSurfaceView.onMeasure() calls ReactSurfaceImpl.updateLayoutSpecs(), which
 * re-reads I18nUtil and re-constrains the root Yoga node. The preference alone is
 * never re-read, so requesting a layout is what makes the change visible.
 */
class LiveDirectionModule : Module() {
  override fun definition() = ModuleDefinition {
    Name("LiveDirection")
    Events("directionChanged")

    Function("setDirection") { direction: String ->
      val rtl = direction == "rtl"
      val context = appContext.reactContext ?: return@Function

      I18nUtil.instance.allowRTL(context, rtl)
      I18nUtil.instance.forceRTL(context, rtl)

      appContext.currentActivity?.let { activity ->
        UiThreadUtil.runOnUiThread {
          val decor = activity.window.decorView
          decor.layoutDirection = if (rtl) View.LAYOUT_DIRECTION_RTL else View.LAYOUT_DIRECTION_LTR
          requestLayoutOnReactRoots(decor)
        }
      }

      sendEvent("directionChanged", mapOf("direction" to direction))
    }

    Function("getDirection") {
      val context = appContext.reactContext
      if (context != null && I18nUtil.instance.isRTL(context)) "rtl" else "ltr"
    }
  }

  private fun requestLayoutOnReactRoots(view: View) {
    if (view is ReactRootView) {
      view.requestLayout()
    }
    if (view is ViewGroup) {
      for (index in 0 until view.childCount) {
        requestLayoutOnReactRoots(view.getChildAt(index))
      }
    }
  }
}
