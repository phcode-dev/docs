import AppKit
import ApplicationServices
import Foundation

let args = CommandLine.arguments
func emit(_ v:Any) {
 let data = try! JSONSerialization.data(withJSONObject:v)
 print(String(decoding:data,as:UTF8.self))
}
func attr(_ el:AXUIElement,_ name:String)->CFTypeRef? {
 var value:CFTypeRef?; return AXUIElementCopyAttributeValue(el,name as CFString,&value) == .success ? value : nil
}
func rect(_ e:AXUIElement)->CGRect?{
 guard let a=attr(e,kAXPositionAttribute),let b=attr(e,kAXSizeAttribute),
 CFGetTypeID(a)==AXValueGetTypeID(), CFGetTypeID(b)==AXValueGetTypeID() else{return nil}
 var p=CGPoint.zero; var s=CGSize.zero
 AXValueGetValue(a as! AXValue,.cgPoint,&p); AXValueGetValue(b as! AXValue,.cgSize,&s)
 return CGRect(origin:p,size:s)
}
func windows()->[[String:Any]] {
 let rows=CGWindowListCopyWindowInfo([.optionOnScreenOnly,.excludeDesktopElements], kCGNullWindowID) as? [[String:Any]] ?? []
 return rows.compactMap { w in
  guard let owner=w[kCGWindowOwnerName as String] as? String,
   (w[kCGWindowLayer as String] as? NSNumber)?.intValue==0,
   let bounds=w[kCGWindowBounds as String] as? [String:NSNumber] else{return nil}
  return ["owner":owner,"id":w[kCGWindowNumber as String] ?? 0,"name":w[kCGWindowName as String] ?? "","x":bounds["X"] ?? 0,"y":bounds["Y"] ?? 0,"w":bounds["Width"] ?? 0,"h":bounds["Height"] ?? 0]
 }
}
func matchApps(_ name:String)->[NSRunningApplication] {NSWorkspace.shared.runningApplications.filter{$0.localizedName==name || $0.bundleIdentifier==name}}
func dump(_ name:String)->[[String:Any]] {
 var rows=[[String:Any]]()
 func visit(_ e:AXUIElement,_ depth:Int,_ window:Int) {
  if depth>18 || rows.count>5500{return}
  let role=attr(e,kAXRoleAttribute) as? String ?? ""
  let title=attr(e,kAXTitleAttribute) as? String ?? ""
  let desc=attr(e,kAXDescriptionAttribute) as? String ?? ""
  let value=attr(e,kAXValueAttribute) as? String ?? ""
  if let q=rect(e), q.width>0, q.height>0 {rows.append(["role":role,"title":String(title.prefix(160)),"desc":String(desc.prefix(160)),"value":String(value.prefix(180)),"x":q.minX,"y":q.minY,"w":q.width,"h":q.height,"depth":depth,"window":window])}
  let kids=attr(e,kAXChildrenAttribute) as? [AXUIElement] ?? []
  for k in kids{visit(k,depth+1,window)}
 }
 for app in matchApps(name){
  let root=AXUIElementCreateApplication(app.processIdentifier)
  for (i,w) in (attr(root,kAXWindowsAttribute) as? [AXUIElement] ?? []).enumerated(){visit(w,0,i)}
 }
 return rows
}
let source=CGEventSource(stateID:.hidSystemState)
func post(_ type:CGEventType,_ point:CGPoint,clicks:Int64=1) {
 let e=CGEvent(mouseEventSource:source,mouseType:type,mouseCursorPosition:point,mouseButton:.left)!
 e.setIntegerValueField(.mouseEventClickState,value:clicks); e.post(tap:.cghidEventTap)
 print("\(Int(Date().timeIntervalSince1970*1000)),\(point.x),\(point.y),\(type.rawValue)")
}
func move(_ a:CGPoint,_ b:CGPoint,_ type:CGEventType,_ steps:Int,_ interval:UInt32) {
 for n in 1...steps {let t=Double(n)/Double(steps);let u=t*t*(3-2*t);post(type,CGPoint(x:a.x+(b.x-a.x)*u,y:a.y+(b.y-a.y)*u));usleep(interval)}
}
func point(_ i:Int)->CGPoint{CGPoint(x:Double(args[i])!,y:Double(args[i+1])!)}
switch args[1] {
case "key":
 let code=CGKeyCode(Int(args[2])!)
 for d in [true,false] {let k=CGEvent(keyboardEventSource:source, virtualKey:code, keyDown:d)!;k.flags=[];if args.count>3 {k.flags=args[3]=="both" ? [.maskCommand,.maskShift] : [.maskCommand]};k.post(tap:.cghidEventTap);usleep(70000)}
case "windows":emit(windows())
case "tree":emit(dump(args[2]))
case "menu":
 var menuRows=[[String:Any]]()
 if let app=matchApps("Finder").first, let v=attr(AXUIElementCreateApplication(app.processIdentifier),kAXMenuBarAttribute) {
  let bar=v as! AXUIElement
  func walk(_ e:AXUIElement,_ depth:Int){
   let title=attr(e,kAXTitleAttribute) as? String ?? ""
   if let q=rect(e),q.width>0,q.height>0 {menuRows.append(["title":title,"value":"","desc":"","role":attr(e,kAXRoleAttribute) as? String ?? "","x":q.minX,"y":q.minY,"w":q.width,"h":q.height])}
   if depth<3 {for child in attr(e,kAXChildrenAttribute) as? [AXUIElement] ?? [] {if depth != 0 || (attr(child,kAXTitleAttribute) as? String)=="File"{walk(child,depth+1)}}}
  }
  walk(bar,0)
 }
 emit(menuRows)
case "info":
 let b=CGDisplayBounds(CGMainDisplayID())
 emit(["w":b.width,"h":b.height,"accessibility":AXIsProcessTrusted(),"screen":CGPreflightScreenCaptureAccess(),"inputs":CGPreflightPostEventAccess()])
case "running":
 emit(matchApps(args[2]).compactMap{$0.bundleURL?.path})
case "drag":
 let a=point(2), b=point(4); let current=CGEvent(source:nil)!.location
 move(current,a,.mouseMoved,10,28000);usleep(420000)
 post(.leftMouseDown,a);usleep(160000);move(a,b,.leftMouseDragged,36,48000);usleep(100000);post(.leftMouseUp,b)
case "click","double":
 let p=point(2);let current=CGEvent(source:nil)!.location
 move(current,p,.mouseMoved,12,25000);usleep(310000)
 post(.leftMouseDown,p);usleep(60000);post(.leftMouseUp,p)
 if args[1]=="double"{usleep(85000);post(.leftMouseDown,p,clicks:2);usleep(45000);post(.leftMouseUp,p,clicks:2)}
default:exit(2)
}
