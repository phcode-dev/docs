#import <Foundation/Foundation.h>
#import <Vision/Vision.h>
int main(int argc, const char **argv) {
    @autoreleasepool {
        NSURL *url = [NSURL fileURLWithPath:[NSString stringWithUTF8String:argv[1]]];
        VNRecognizeTextRequest *request = [VNRecognizeTextRequest new];
        request.recognitionLevel = VNRequestTextRecognitionLevelAccurate;
        request.usesLanguageCorrection = NO;
        VNImageRequestHandler *handler = [[VNImageRequestHandler alloc] initWithURL:url options:@{}];
        NSError *error = nil;
        if (![handler performRequests:@[request] error:&error]) return 1;
        NSMutableArray *lines = [NSMutableArray new];
        for (VNRecognizedTextObservation *line in request.results) {
            CGRect r = line.boundingBox;
            NSString *label = [[line topCandidates:1] firstObject].string;
            if (label) [lines addObject:@{@"text":label,@"x":@(CGRectGetMidX(r)),@"y":@(1-CGRectGetMidY(r))}];
        }
        NSData *data = [NSJSONSerialization dataWithJSONObject:lines options:0 error:&error];
        fwrite(data.bytes, 1, data.length, stdout);
    }
}
