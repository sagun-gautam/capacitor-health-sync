// swift-tools-version: 5.9
import PackageDescription

let package = Package(
    name: "SagunCapacitorHealthSync",
    platforms: [.iOS(.v14)],
    products: [
        .library(
            name: "SagunCapacitorHealthSync",
            targets: ["CapacitorHealthSyncPlugin"])
    ],
    dependencies: [
        .package(url: "https://github.com/ionic-team/capacitor-swift-pm.git", from: "7.0.0")
    ],
    targets: [
        .target(
            name: "CapacitorHealthSyncPlugin",
            dependencies: [
                .product(name: "Capacitor", package: "capacitor-swift-pm"),
                .product(name: "Cordova", package: "capacitor-swift-pm")
            ],
            path: "ios/Sources/CapacitorHealthSyncPlugin"),
        .testTarget(
            name: "CapacitorHealthSyncPluginTests",
            dependencies: ["CapacitorHealthSyncPlugin"],
            path: "ios/Tests/CapacitorHealthSyncPluginTests")
    ]
)
