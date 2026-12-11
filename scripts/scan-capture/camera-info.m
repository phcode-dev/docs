#import <AVFoundation/AVFoundation.h>
#import <VisionKit/VisionKit.h>
#import <Foundation/Foundation.h>

// Report public framework values from the running iOS device. The JS capture
// script checks these together with the actual Files menu.
int main(void) {
    @autoreleasepool {
        AVCaptureDeviceDiscoverySession *session = [AVCaptureDeviceDiscoverySession
            discoverySessionWithDeviceTypes:@[AVCaptureDeviceTypeBuiltInWideAngleCamera]
            mediaType:AVMediaTypeVideo position:AVCaptureDevicePositionUnspecified];
        NSDictionary *facts = @{
            @"cameraCount": @(session.devices.count),
            @"documentCameraSupported": @([VNDocumentCameraViewController isSupported])
        };
        NSData *json = [NSJSONSerialization dataWithJSONObject:facts options:0 error:nil];
        fwrite(json.bytes, 1, json.length, stdout);
    }
    return 0;
}
