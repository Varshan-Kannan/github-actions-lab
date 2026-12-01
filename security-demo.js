// Classroom static analysis example.
// This function is not connected to any application.
 
function processInput(input) {
    const value = Number(input);
 
    if (!Number.isFinite(value)) {
        throw new Error("Invalid numeric input");
    }
 
    return value;
}