import ExpoModulesCore
import React
import UIKit

/**
 * Applies a layout direction to the running React surface.
 *
 * RCTFabricSurface bakes `layoutConstraints.layoutDirection` from RCTI18nUtil in
 * `-updateLayoutContext`, which React Native only calls at surface creation, on
 * first view creation and on dynamic type changes. Re-invoking it after the
 * preference changes is what makes the surface flip without a reload.
 */
public class LiveDirectionModule: Module {
  public func definition() -> ModuleDefinition {
    Name("LiveDirection")

    Events("directionChanged")

    Function("setDirection") { (direction: String) in
      let rtl = direction == "rtl"
      let util = try requireI18nUtil()
      util.allowRTL(rtl)
      util.forceRTL(rtl)

      DispatchQueue.main.async {
        SurfaceDirectionApplier.apply(rtl: rtl)
      }

      self.sendEvent("directionChanged", ["direction": direction])
    }

    Function("getDirection") { () -> String in
      try requireI18nUtil().isRTL() ? "rtl" : "ltr"
    }
  }
}

private func requireI18nUtil() throws -> RCTI18nUtil {
  guard let util = RCTI18nUtil.sharedInstance() else {
    throw NSError(
      domain: "LiveDirection",
      code: 1,
      userInfo: [NSLocalizedDescriptionKey: "RCTI18nUtil is unavailable"]
    )
  }
  return util
}

private enum SurfaceDirectionApplier {
  static func apply(rtl: Bool) {
    let attribute: UISemanticContentAttribute = rtl ? .forceRightToLeft : .forceLeftToRight

    guard let window = keyWindow() else { return }
    window.semanticContentAttribute = attribute
    window.rootViewController?.view.semanticContentAttribute = attribute

    // `-updateLayoutContext` is private. Guarded with responds(to:) so a future
    // React Native release fails soft instead of crashing.
    let selector = NSSelectorFromString("_updateLayoutContext")
    for surfaceView in surfaceViews(in: window) {
      guard let surface = surfaceView.surface as? NSObject, surface.responds(to: selector) else {
        continue
      }
      surface.perform(selector)
    }
  }

  private static func keyWindow() -> UIWindow? {
    let scenes = UIApplication.shared.connectedScenes.compactMap { $0 as? UIWindowScene }
    return scenes.flatMap { $0.windows }.first(where: { $0.isKeyWindow })
      ?? UIApplication.shared.windows.first(where: { $0.isKeyWindow })
  }

  private static func surfaceViews(in view: UIView) -> [RCTSurfaceView] {
    var result: [RCTSurfaceView] = []
    if let surfaceView = view as? RCTSurfaceView {
      result.append(surfaceView)
    }
    for subview in view.subviews {
      result.append(contentsOf: surfaceViews(in: subview))
    }
    return result
  }
}
