# Three.js Earth Visualization

A beautiful 3D interactive Earth visualization built with [Three.js](https://threejs.org/). This project renders a rotating globe with realistic textures, cloud layers, and interactive controls.

![Preview](earth.jpg)

## Features

- 🌍 **3D Earth Sphere** - High-resolution textured Earth with realistic surface details
- ☁️ **Cloud Layer** - Semi-transparent animated cloud cover that rotates at a different speed
- 🗺️ **Normal Mapping** - Realistic surface detail using normal maps for enhanced depth
- 💡 **Directional Lighting** - Dynamic lighting for enhanced 3D appearance
- 🎯 **Interactive Controls** - Mouse wheel support to rotate the Earth group
- 📱 **Responsive Design** - Automatically adjusts to window resizing
- ✨ **Anti-aliasing** - Smooth rendered edges for better visual quality

## Getting Started

### Prerequisites

No build process or installation required! This project uses ES modules imported directly from CDN.

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Danny-Wits/threejs.git
cd threejs
```

2. Serve the files locally (required for module imports to work):
```bash
# Using Python 3
python -m http.server 8000

# Or using Node.js
npx http-server
```

3. Open your browser and navigate to `http://localhost:8000`

## Usage

The application will automatically start rendering the rotating Earth visualization. 

### Controls

- **Mouse Wheel** - Rotate the entire Earth and cloud group around the vertical axis
- **Window Resize** - The visualization automatically adjusts to window dimensions

## Project Structure

```
├── index.html          # HTML entry point
├── index.js            # Main Three.js application code
├── earth.jpg           # Earth surface texture
├── clouds.jpg          # Cloud layer texture
├── normal.tif          # Normal map for surface detail
├── CNAME               # Custom domain configuration
└── README.md           # This file
```

## Technologies

- **Three.js** - 3D graphics library (v0.161.0)
- **JavaScript ES6+** - Modern JavaScript
- **WebGL** - Hardware-accelerated graphics rendering
- **TIFF Loader** - Custom loader for TIFF format normal maps

## How It Works

### Scene Setup
The application creates a Three.js scene with:
1. **Camera** - Perspective camera positioned 2 units away from origin
2. **Renderer** - WebGL renderer with anti-aliasing enabled
3. **Lighting** - A directional light positioned to illuminate the globe

### Objects
1. **Earth** - A sphere geometry with surface textures applied
2. **Clouds** - A slightly larger sphere (1.01x scale) with semi-transparent cloud textures
3. **Group** - Both spheres are grouped together for synchronized rotation

### Textures
- **Earth Map** - Color texture for the planet surface (earth.jpg)
- **Normal Map** - TIFF format map for surface detail (normal.tif)
- **Cloud Map** - Transparent texture for cloud layer with additive blending (clouds.jpg)

### Animation
- Earth rotates around the Y-axis at one speed
- Clouds rotate at a slower speed for a realistic effect
- Smooth animation via `requestAnimationFrame`

## Customization

You can easily customize the visualization:

### Change Rotation Speeds
Modify the dividers in `index.js` line 53-54:
```javascript
earth.rotation.y = t / 25000;  // Slower = larger number
cloud.rotation.y = t / 20000;  // Adjust cloud speed
```

### Adjust Cloud Opacity
Modify line 33 in `index.js`:
```javascript
opacity: 0.8,  // Change between 0 (transparent) and 1 (opaque)
```

### Change Sphere Resolution
Modify line 22 in `index.js`:
```javascript
new THREE.SphereGeometry(1, 64, 64);  // Increase for higher quality
```

### Adjust Lighting
Modify the light position in line 46:
```javascript
light.position.set(1, 0, 5);  // Change X, Y, Z coordinates
```

## Browser Compatibility

Works on all modern browsers that support:
- WebGL
- ES6 Modules
- Import Maps

Tested on:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

## Performance Notes

- **High-res geometry** (64x64 sphere segments) - Adjust if performance is sluggish
- **TIFF loading** - Uses Three.js TIFFLoader for efficient normal map format
- **Texture optimization** - Consider compressing textures for faster loading

## Future Enhancements

- [ ] Orbit controls for better camera manipulation
- [ ] Atmosphere layer
- [ ] Star field background
- [ ] Day/night cycle
- [ ] Zoom in/out functionality
- [ ] Information panels for geographical data

## License

This project is open source. Feel free to use and modify it for your own purposes.

## Contributing

Contributions are welcome! Feel free to:
1. Fork the repository
2. Create a feature branch
3. Make your improvements
4. Submit a pull request

## Resources

- [Three.js Documentation](https://threejs.org/docs/)
- [Three.js Examples](https://threejs.org/examples/)
- [WebGL Fundamentals](https://webglfundamentals.org/)

---

Made with ❤️ by [Danny-Wits](https://github.com/Danny-Wits)