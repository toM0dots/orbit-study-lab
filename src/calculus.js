// A second layer for students who want to derive the result behind a plate.
export const calculus={
 slope:[
  "Compare two positions a short time h apart. The average velocity over that interval differs from the instantaneous velocity by exactly h in these units.",
  "\\frac{x(t+h)-x(t)}{h}=2t-4+h",
  "Let h approach zero. At the turn the first derivative vanishes but the second derivative remains positive.",
  "\\dot x(2)=0,\\qquad \\ddot x(2)=2"
 ],
 flight:[
  "Accumulate the constant downward acceleration, starting with 6 m/s upward.",
  "v_y(t)=6-\\int_0^t 10\\,du=6-10t",
  "Integrate again to get height. At the peak, the positive area under the velocity graph is the height gained.",
  "y(0.6)=\\int_0^{0.6}(6-10t)\\,dt=1.8\\ \\text{m}"
 ],
 ramp:[
  "When acceleration is known as a function of position, the chain rule lets us remove time. Let s measure distance downhill.",
  "\\frac{dv}{dt}=\\frac{dv}{ds}\\frac{ds}{dt}=v\\frac{dv}{ds}",
  "For a straight ramp, integrate from rest. At a given drop in height, the final speed is independent of the incline angle.",
  "\\int_0^v u\\,du=gs\\sin\\theta\\quad\\Rightarrow\\quad v^2=2g\\Delta h_{\\rm drop}"
 ],
 drag:[
  "In SI units the differential equation is dv/dt = 4 − v. Divide by the gap from terminal speed and integrate from rest.",
  "\\int_0^v\\frac{du}{4-u}=\\int_0^t ds",
  "The logarithm measures how much of the initial gap remains. Exponentiating gives the velocity.",
  "\\ln\\frac{4}{4-v}=t\\quad\\Rightarrow\\quad v=4(1-e^{-t})"
 ],
 orbit:[
  "Write a circular path of radius R as two oscillating coordinates with the same angular frequency.",
  "\\vec r(t)=R(\\cos\\omega t,\\sin\\omega t)",
  "Each derivative exchanges sine and cosine. Differentiating twice reverses the position vector. With speed Rω this gives the inward acceleration.",
  "\\ddot{\\vec r}=-\\omega^2\\vec r,\\qquad |\\vec a|=v^2/R"
 ],
 work:[
  "The straight force graph has slope 5/14 newtons per meter. Its integral is the sum of the work done over every tiny displacement.",
  "\\int_0^{14}\\frac{5x}{14}\\,dx=\\left[\\frac{5x^2}{28}\\right]_0^{14}=35",
  "Use the chain rule to change from work per unit distance to work per unit time.",
  "\\frac{dW}{dt}=\\frac{dW}{dx}\\frac{dx}{dt}=F_xv_x"
 ],
 impulse:[
  "Momentum changes at the rate set by net force. The triangular pulse has a different slope on either side of its peak, so split the integral.",
  "\\Delta p=\\int_0^1 6t\\,dt+\\int_1^2 6(2-t)\\,dt",
  "Each half adds three newton seconds. For the same area and the same initial momentum, the final momentum is independent of pulse shape.",
  "p_f-p_i=6\\ \\text{kg}\\,\\text{m}/\\text{s}"
 ],
 crash:[
  "During contact, the carts exert equal and opposite forces on one another at every instant. Add both momentum equations.",
  "\\frac{d}{dt}(p_1+p_2)=F_{\\rm ext}",
  "Integrate over the short collision. With negligible external impulse the center of mass maintains its velocity, even if the carts deform.",
  "\\Delta p_{\\rm total}=\\int_{t_i}^{t_f}F_{\\rm ext}\\,dt\\simeq0"
 ],
 torque:[
  "For a uniform rod, each strip of length dx has mass M dx/L. Weight its contribution by the square of its distance from the pivot.",
  "I_{\\rm end}=\\int_0^L x^2\\frac{M}{L}\\,dx=\\frac{ML^2}{3}",
  "Move the pivot to the center and the same integral runs from negative L/2 to positive L/2. The inertia falls by a factor of four.",
  "I_{\\rm center}=\\frac{ML^2}{12}"
 ],
 roll:[
  "Divide a uniform disk into thin rings. Each ring of radius r and thickness dr has area 2πr dr. Multiply by the disk’s mass per unit area.",
  "dm=\\frac{M}{\\pi R^2}\\,2\\pi r\\,dr",
  "More mass lies at larger radii, where each gram contributes more to the rotational inertia.",
  "I=\\frac{2M}{R^2}\\int_0^R r^3\\,dr=\\tfrac12 MR^2"
 ],
 spin:[
  "Differentiate the product of inertia and angular speed. Even with no external torque, both factors can change.",
  "0=I\\dot\\omega+\\dot I\\omega",
  "Divide through by angular momentum. The fractional rates have equal sizes and opposite signs.",
  "\\frac{\\dot\\omega}{\\omega}=-\\frac{\\dot I}{I}"
 ],
 spring:[
  "Insert a trial sine wave into the equation of motion. Differentiating twice brings back the same sine wave with a negative multiplier.",
  "x=A\\sin(\\omega t)\\quad\\Rightarrow\\quad \\ddot x=-\\omega^2 x",
  "Matching coefficients determines the angular frequency. The mass takes one full cycle to accumulate a phase of two pi.",
  "m\\omega^2=k,\\qquad T=2\\pi\\sqrt{m/k}"
 ]
}
