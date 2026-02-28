// Простейшая имитация EKF (не математический, а демонстрационный)
function ekfFilter(x, noise = 0.003) {
    return x + (Math.random() - 0.5) * noise;
}
