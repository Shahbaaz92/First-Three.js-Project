// **************Three.js Basics*************/

// TODO First Basic Project - Rendering a simple 3D box using Three.js
// Three.js is a JavaScript library that makes it easy to create 3D graphics in the browser. It uses WebGL to render 3D graphics and provides a simple API for creating and manipulating 3D objects.
// It is a powerful library that allows you to create complex 3D scenes with ease. It is widely used in web development for creating 3D graphics and animations.
//Three.js uses webGL to render 3D graphics in the browser. WebGL is a JavaScript API that allows you to create 3D graphics in the browser without the need for plugins. It is based on OpenGL ES, which is a subset of the OpenGL API used for embedded systems. WebGL is supported by all modern browsers and provides hardware-accelerated 3D graphics rendering.
//WebGL is a low-level API that provides a lot of flexibility and control over the rendering process. However, it can be complex and difficult to use for beginners. Three.js abstracts away the complexity of WebGL and provides a simple API for creating and manipulating 3D objects. It also provides a lot of built-in features such as lighting, shadows, and materials that make it easy to create realistic 3D scenes.

//Todo Three.js Installing and Importing
// Three.js can be installed using npm (Node Package Manager) or by including the library directly in your HTML file using a script tag. The recommended way to install Three.js is by using npm, as it allows you to manage dependencies and keep your project organized.
//! npm install three
// Import everything from three.js
//! import * as THREE from "three";
//This will import all core classes of Three.js inside the THREE variable from the three dependency.

//! Three.js Elements
//* CANAVAS
// Canvas - A canvas is an HTML element that can be used to render graphics. It is a container for the 3D scene.
//  The canvas element is used to create a drawing surface for the 3D scene. It is used to render the 3D graphics on the screen.
//!  const canvas = document.querySelector("canvas.webgl");
// from index.html, we are selecting the canvas element with the class "webgl" and storing it in a variable called canvas. This canvas will be used to render the 3D scene.

//* SCENE
// Scene - A scene is a container for all the objects in the 3D world. It is used to create a 3D environment where the objects can be rendered.
//!  const scene = new THREE.Scene();

//* OBJECT
// Object - An object in the scene is anything that has a position, rotation, and scale and can be rendered on the scene.

//* GEOMETRY
// Geometry - A geometry is a shape that can be rendered in the scene. It defines the shape of the object.
//!  const geometry = new THREE.BoxGeometry(1, 1, 1);

//* MATERIAL
// Material - A material is a surface that can be applied to a geometry. It defines how the object will look when rendered.
//!  const material = new THREE.MeshBasicMaterial({ color: 0x000045 });

//* MESH
// Mesh - A mesh is a combination of geometry and material. It is the object that will be rendered in the scene.
//!  const mesh = new THREE.Mesh(geometry, material);

// Add the mesh to the scene
//!  scene.add(mesh);

//* Canvas>Scene>Mesh>Geometry+Material
// The canvas is the container for the scene, the scene is the container for the mesh, and the mesh is the combination of geometry and material. The geometry defines the shape of the mesh, and the material defines how the mesh will look when rendered.

//* SIZES
//  Sizes - The sizes of the scene are the width and height of the viewport. It defines how the scene will be rendered on the screen.
//!  const sizes = {
//!    width: 800,
//!    height: 600,
//!  };

//*CAMERA
//  Camera - A camera is a virtual camera that defines the view of the scene. It determines what will be visible in the scene.
// The aspect ratio is the width of the canvas divided by its height.
//!  const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height);
//!  scene.add(camera);
//!  camera.position.z = 3; // Set the position of the camera
//!  camera.position.x = 1; // Set the position of the camera
//!  camera.position.y = 0.15; // Set the position of the camera

//* RENDERER
//  Render - A renderer is a component that renders the scene and camera. It takes the scene and camera as input and outputs the rendered image to the screen. Renderer is always last step.

//!  const renderer = new THREE.WebGLRenderer({
//!    canvas: canvas,
//!  });
//!  renderer.setSize(sizes.width, sizes.height);

//!  renderer.render(scene, camera);

//* Canvas>Renderer>Scene+Camera>Mesh>Geometry+Material
// The canvas is the container for the renderer, the renderer takes the scene and camera as input and outputs the rendered image to the screen. The scene is the container for the mesh, and the mesh is the combination of geometry and material. The geometry defines the shape of the mesh, and the material defines how the mesh will look when rendered.

//TODO  Practice
import * as THREE from "three";
import gsap from "gsap";
const canvas = document.querySelector("canvas.webgl");
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js"; //can also be written as 'three/addons/controls/OrbitControls.js', depending on the three.js version i.e. r152 and above.

const scene = new THREE.Scene();
const geometry = new THREE.BoxGeometry(1, 1, 1);
const material = new THREE.MeshBasicMaterial({ color: 0xffcd06 });
const mesh = new THREE.Mesh(geometry, material);
scene.add(mesh);

const sizes = {
  width: 750,
  height: 650,
};

/**
 * Cursor
 // The cursor object is used to store the position of the mouse cursor in normalized device coordinates (NDC). NDC is a coordinate system where the x and y coordinates range from -1 to 1, with (0, 0) being the center of the screen. The cursor position is updated whenever the mouse moves, and it is used to control the camera position in the animation loop.
 */
const cursor = {
  x: 0,
  y: 0,
};
window.addEventListener("mousemove", (event) => {
  cursor.x = event.clientX / sizes.width - 0.5; // -0.5 to center the cursor
  cursor.y = -(event.clientY / sizes.height - 0.5); // -0.5 to center the cursor and invert y axis
});

let camera = new THREE.PerspectiveCamera(
  75,
  sizes.width / sizes.height,
  0.1,
  100,
);
// const aspectRatio = sizes.width / sizes.height;
// camera = new THREE.OrthographicCamera(
//   -1 * aspectRatio,
//   1 * aspectRatio,
//   1,
//   -1,
//   0.1,
//   100
// );
scene.add(camera);
camera.position.x = 0.5;
camera.position.y = 0.5;
camera.position.z = 4;

//* Controls

const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true; // Enable damping (inertia) for smoother controls

//! TRANSFORM OBJECTS

// Transformations are used to change the position, rotation, scale and quaternion of objects in the scene. Three.js provides methods to apply transformations to objects easily.

//* Position
mesh.position.y = 0; // upwards/downwards -
mesh.position.x = 0; // sidewards
mesh.position.z = 0; // forwards/backwards

// Generally added before adding the mesh to the scene.

//* Position Methods
//!  mesh.position.set(1, -0.5, -4); // Set the position of the mesh to (1, -0.5, -4) where x=1, y=-0.5, z=-4.
//!  console.log(mesh.position.length()); // Get the length of the position vector from the origin (0,0,0) to the mesh position.
//!  mesh.position.normalize(); // Normalize the position vector to make it a unit vector.
//  console.log(mesh.position.length());
//!  console.log(mesh.position.distanceTo(camera.position)); // Get the distance between the mesh position and the camera position.

//* Axes Helper - An axis helper is a visual representation of the axes in the scene. It helps to visualize the orientation of the objects in the scene.
const axesHelper = new THREE.AxesHelper(3);
//! scene.add(axesHelper);

//* Scale
//!  mesh.scale.x = 2;
//!  mesh.scale.y = 0.5;
//!  mesh.scale.z = 0.5;
//!  mesh.scale.set(0,0,0)

//* Rotation
//!  mesh.rotation.x = 4;
//!  mesh.rotation.z = 0;
//!  mesh.rotation.y = Math.PI;
//!  mesh.rotation.x = Math.PI / 4;
//!  mesh.rotation.y = Math.PI * 0.25; // Rotate the object by 180 degrees around the y-axis;
// Reordering rotation - The order of rotation is important when applying multiple rotations to an object. By default, the order of rotation is XYZ, which means that the object will be rotated around the X-axis first, then the Y-axis, and finally the Z-axis. You can change the order of rotation using the reorder method of the rotation property of the mesh. For example, if you want to rotate the object around the Y-axis first, then the X-axis, and finally the Z-axis, you can use the following code:
//!  mesh.rotation.reorder("YXZ");
//!  mesh.rotation.set(Math.PI / 4, Math.PI * 0.25, 0);

//* Quaternion
// A quaternion is a mathematical representation of rotation that avoids gimbal lock and provides smooth interpolation between rotations. It is used to represent the orientation of objects in 3D space. Three.js provides a Quaternion class that can be used to create and manipulate quaternions. You can set the rotation of an object using quaternions by using the quaternion property of the mesh. For example, you can set the rotation of an object to 45 degrees around the Y-axis using the following code:
//!  mesh.quaternion.setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.PI / 4); // Rotate the object by 45 degrees around the Y-axis using quaternions.

//* Combining Transformations - You can combine transformations by applying them in the order you want. For example, you can first scale the object, then rotate it, and finally translate it.
//! mesh.scale.set(1.5, 1.5, 1.5);
//! mesh.rotation.set(Math.PI / 4, Math.PI * 0.25, 0);
//! mesh.position.set(0.5, 0.5, 0);

//* LookAt - The lookAt method is used to make the camera look at a specific point in the scene. It takes a vector as input and makes the camera look at that point.

camera.lookAt(mesh.position); // Make the camera look at the mesh position.

// camera.lookAt(new THREE.Vector3(0, -1, 0));// Make the camera look at the point (0, -1, 0) in the scene.

//! GROUPING OBJECTS

//* Scene Graph - The scene graph is a hierarchical representation of the objects in the scene. It defines the parent-child relationship between the objects in the scene.
//* Group - A group is a container for objects in the scene. It is used to group objects together and to apply transformations to them. When you apply a transformation to a group, it will affect all the objects in the group. For example, if you want to move a group of objects together, you can create a group and add the objects to it. Then you can apply the transformation to the group, and all the objects in the group will be moved together.

//TODO  New Group

/*
 
 * Objects
 
const group = new THREE.Group()
group.scale.y = 2
group.rotation.y = 0.2
scene.add(group)

const cube1 = new THREE.Mesh(
    new THREE.BoxGeometry(1, 1, 1),
    new THREE.MeshBasicMaterial({ color: 0xff0000 })
)
cube1.position.x = - 1.5
group.add(cube1)

const cube2 = new THREE.Mesh(
    new THREE.BoxGeometry(1, 1, 1),
    new THREE.MeshBasicMaterial({ color: 0x00ff00 })
)
cube2.position.x = 0
group.add(cube2)

const cube3 = new THREE.Mesh(
    new THREE.BoxGeometry(1, 1, 1),
    new THREE.MeshBasicMaterial({ color: 0x0000ff })
)
cube3.position.x = 1.5
group.add(cube3)
*/

//* Rendering (Continued from above)

const renderer = new THREE.WebGLRenderer({
  canvas: canvas,
});
renderer.setSize(sizes.width, sizes.height);
//  renderer.render(scene, camera);

//! ANIMATION
// Animation is the process of creating the illusion of motion by displaying a series of images or frames. In Three.js, animation is done using the requestAnimationFrame method, which is a built-in method in JavaScript that allows you to create smooth animations.

//* Using requestAnimationFrame

//The primary purpose of requestAnimationFrame is not to run code on each frame. requestAnimationFrame will execute the function you provide on the next frame. But then, if this function also uses requestAnimationFrame to execute that same function on the next frame, you'll end up with your function being executed on each frame forever which is exactly what we want.
// It is used to create a loop that updates the scene and renders it at a specific frame rate. The requestAnimationFrame method takes a callback function as input and calls it before the next repaint of the browser.

//* Animate Example using requestAnimationFrame
//Create a function named tick and call this function once. In this function, use window.requestAnimationFrame(...) to call this same function on the next frame:

// const tick = () =>
// {
//     console.log('tick')
//     window.requestAnimationFrame(tick)
// }

// tick() //That's it. You have your infinite loop.

//* Adaptation to the framerate, Animation control using time
// The time variable is used to keep track of the time elapsed since the last frame. It is used to calculate the delta time, which is the time difference between the current frame and the previous frame. The delta time is used to update the position and rotation of the objects in the scene.
//  It is used to create smooth animations that are independent of the frame rate. The delta time is calculated by subtracting the current time from the previous time. The delta time is then used to update the position and rotation of the objects in the scene.

//Example of Animation control using time
// let time = Date.now();

//* Animation using performance.now() - It is a built-in method in JavaScript that returns the current time in milliseconds. It is used to calculate the delta time between frames. The performance.now() method is more accurate than Date.now() and is recommended for use in animations.

/* let time = performance.now();

  const loop = () => {
  const currentTime = performance.now();
  const deltaTime = currentTime - time;
  time = currentTime;

  mesh.position.x += 0.01;
  mesh.rotation.y += 0.01 * deltaTime;

  renderer.render(scene, camera);
  window.requestAnimationFrame(loop);
 };
*/

//* Animation control using Three.Clock()

// It is a built-in class in the three.js library. The Three.Clock class is a utility class that provides a simple way to keep track of time in your application.
// The Three.Clock class is used to keep track of the time elapsed since the last frame. It is used to create smooth animations that are independent of the frame rate. The Three.Clock class provides methods to start, stop, and reset the clock. It also provides methods to get the elapsed time and delta time.
//The Three.Clock is deprecated in the latest version of Three.js. Instead, you can use the built-in performance.now() method to get the current time in milliseconds. You can then calculate the delta time between frames by subtracting the current time from the previous time. The delta time can then be used to update the position and rotation of objects in the scene.

//Example of Animation control using Three.Clock()
// const clock = new THREE.Clock();

//*Animation with Three.Timer()
// The Three.Timer class is a utility class that provides a simple way to keep track of time in your application. It is used to create smooth animations that are independent of the frame rate. The Three.Timer class provides methods to start, stop, and reset the timer. It also provides methods to get the elapsed time and delta time.

const timer = new THREE.Timer();
timer.connect(document);
// The connect method is used to connect the timer to a DOM element. It allows you to display the elapsed time on the screen. The timer will update the DOM element with the elapsed time every frame. You can use any DOM element, such as a div or span, to display the elapsed time.
// It uses Page Visibility API to pause the timer when the page is not visible, which helps to save resources and improve performance.
const tick = (timestamp) => {
  //The timestamp parameter is a DOMHighResTimeStamp, which is a number representing the current time in milliseconds. It is passed to the callback function of requestAnimationFrame and can be used to calculate the delta time between frames. It is automatically provided by the browser and does not need to be calculated manually. The timestamp is used to update the timer and calculate the elapsed time since the last frame.

  // Update the timer
  // The timer is updated with the current timestamp, which is passed to the tick function by requestAnimationFrame. The timer keeps track of the elapsed time since the last frame and provides a delta time that can be used to update the position and rotation of objects in the scene.
  timer.update(timestamp);
  const elapsedTime = timer.getElapsed();
  //getElapsed() method returns the total time elapsed since the timer was started. It is used to calculate the position and rotation of objects in the scene based on the elapsed time.

  // Update objects
  mesh.rotation.y = elapsedTime * Math.PI; //
  // mesh.rotation.x = elapsedTime * Math.PI; //
  mesh.position.x = Math.sin(elapsedTime);
  mesh.position.y = Math.cos(elapsedTime);

  //Update camera
  // camera.position.x = cursor.x * 10;
  // camera.position.y = cursor.y * 10;
  camera.position.x = Math.sin(cursor.x * Math.PI * 2) * 3;
  camera.position.z = Math.cos(cursor.x * Math.PI * 2) * 3;
  camera.position.y = cursor.y * 5;
  camera.lookAt(mesh.position);

  // Update the controls in the animation loop
  controls.update();
  // Render Object
  renderer.render(scene, camera);
  // Call the loop again
  window.requestAnimationFrame(tick);
};
tick();

//* Rendering using setAnimationLoop() -
//  The setAnimationLoop() method is a built-in method in the three.js library that allows you to create a loop that updates the scene and renders it at a specific frame rate. It takes a callback function as input and calls it before the next repaint of the browser. The setAnimationLoop() method is similar to requestAnimationFrame(), but it is designed specifically for use with three.js and provides additional features such as automatic handling of VR and AR rendering.
//Example - renderer.setAnimationLoop(tick); - here tick is the callback function that will be called before the next repaint of the browser. The setAnimationLoop() method will automatically handle the timing of the loop and ensure that it runs at a consistent frame rate. It is recommended to use setAnimationLoop() instead of requestAnimationFrame() when working with three.js, as it provides additional features and optimizations for rendering 3D scenes. We use requestAnimationFrame() here because we are not using VR or AR rendering in this example.

//* Library - Animation control using gsap
//We use a libraries like gsap to create animations in JavaScript. It provides a simple API for creating complex animations with ease. It is widely used in web development for creating animations and transitions. GSAP has a built-in requestAnimationFrame, so you don't need to update the animation by yourself, but still, if you want to see the cube moving, you need to keep doing the renders of your scene on each frame.

//* GSAP Library - GreenSock Animation Platform
// The gsap library is used to create animations in JavaScript. It provides a simple API for creating complex animations with ease. It is widely used in web development for creating animations and transitions.
// It is a powerful library that allows you to create complex animations with ease. It is widely used in web development for creating animations and transitions.

//  gsap.to(mesh.position, { duration: 1, delay: 1, x: 2 });
//  gsap.to(mesh.position, { duration: 1, delay: 2, x: 0 });

//  const loop = () => {
//    renderer.render(scene, camera);
//    window.requestAnimationFrame(loop);
//  };

//  loop();
// GSAP has a built-in requestAnimationFrame, so you don't need to update the animation by yourself, but still, if you want to see the cube moving, you need to keep doing the renders of your scene on each frame.

// Other Libraries - Animation control using anime.js, mo.js, velocity.js, popmotion, and many more. These libraries provide a simple API for creating complex animations with ease. They are widely used in web development for creating animations and transitions.

//! CAMERAS - Extended
//* Camera
//The Camera class is what we call an abstract class. You're not supposed to use it directly, but you can inherit from it to have access to common properties and methods. Some of the following classes inherit from the Camera class.

//* Types of Camera Classes in Three.js:
// 1. PerspectiveCamera - A perspective camera is a camera that simulates the way the human eye sees the world. It uses a perspective projection to create a 3D effect. It is used to create realistic 3D scenes.
// 2. OrthographicCamera - An orthographic camera is a camera that uses an orthographic projection to create a 2D effect. It is used to create 2D scenes and is often used in games and applications where a 2D view is required.
// 3. CubeCamera - A cube camera is a camera that captures the scene from six different angles and creates a cube map. It is used to create reflections and refractions in the scene.
// 4. ArrayCamera - An array camera is a camera that uses multiple cameras to create a 3D effect. It is used to create complex 3D scenes and is often used in games and applications where a 3D view is required.
// 5. StereoCamera - A stereo camera is a camera that uses two cameras to create a 3D effect. It is used to create realistic 3D scenes and is often used in games and applications where a 3D view is required.

//* Perspective Camera
//This camera simulates the way the human eye sees. Objects that are further away appear smaller, creating a sense of depth and realism in 3D scenes.

//  const camera = new THREE.PerspectiveCamera( 75, sizes.width / sizes.height, 0.1, 1000 );
//Here -
//    75 is  Field of View - It corresponds to your camera view's vertical amplitude angle in degrees. If you use a small angle, you'll end up with a long scope effect, and if you use a wide-angle, you'll end up with a fish eye effect because, in the end, what the camera sees will be stretched or squeezed to fit the canvas.
//    sizes.width / sizes.height, is the Aspect Ratio - It is the ratio of the width to the height of the camera's view. It is used to determine how the camera will render the scene. If the aspect ratio is not set correctly, the scene will appear distorted.
//    0.1, is the Near value - objects closer than this distance will not be rendered
//    1000 is the Far value - objects further than this distance will not be rendered
//  );

//* Orthographic Camera
// This camera uses orthographic projection, where objects maintain their size regardless of their distance from the camera. It is often used in 2D games, architectural visualizations, and technical drawings where accurate measurements are essential.

// camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 100);
// The parameters define the left, right, top, bottom, near, and far clipping planes of the camera's view frustum.

//! Camera Custom Controls

//! Camera Built-in Controls
// 1.OrbitControls - A control that allows the camera to orbit around a     target. It is used to create a 3D view of the scene.
//*  import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
//  const controls = new OrbitControls(camera, canvas);
// You can now drag and drop using both the left mouse or the right mouse to move the camera, and you can scroll up or down to zoom in or out.
// It's much easier than our custom code, and it comes with more controls

//* Target
// By default, the camera is looking at the center of the scene. We can change that with the target property.
// This property is a Vector3, meaning that we can change its x, y and z properties.
// If we want the OrbitControls to look above the cube by default, we just have to increase the y property
// controls.target.y = 2
//
// But this won’t work just like that because we need to tell the OrbitControl to update itself. And we can do that by calling the update method right after.
//  controls.update(); // Update the controls in the animation loop

//  controls.enableDamping = true; // Enable damping (inertia) for smoother controls
//  controls.update(); // Update the controls in the animation loop

//* Other controls available in Three.js:
// 2.TrackballControls - A control that allows the camera to trackball around a target. It is used to create a 3D view of the scene.

// 3.FirstPersonControls - A control that allows the camera to move in first person view. It is used to create a first person view of the scene.

// 4.FlyControls - A control that allows the camera to fly around the scene. It is used to create a flying view of the scene.

// 5.PointerLockControls - A control that allows the camera to move in first person view using the mouse. It is used to create a first person view of the scene using the mouse.

// 6.TransformControls - A control that allows the user to transform objects in the scene. It is used to move, rotate, and scale objects in the scene.

// 7.DragControls - A control that allows the user to drag objects in the scene. It is used to move objects in the scene using the mouse.

//! Full Screen and Resizing
