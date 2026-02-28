async function trainLSTMmodel(points) {

    const model = tf.sequential();
    model.add(tf.layers.lstm({ units: 32, returnSequences: false, inputShape: [5, 1] }));
    model.add(tf.layers.dense({ units: 1 }));

    model.compile({ optimizer: "adam", loss: "mse" });

    let xs = [];
    let ys = [];

    for (let i = 0; i < points.length - 6; i++) {
        xs.push(points.slice(i, i + 5));
        ys.push(points[i + 5]);
    }

    let X = tf.tensor(xs).expandDims(-1);
    let Y = tf.tensor(ys);

    await model.fit(X, Y, { epochs: 40 });

    return model;
}

document.getElementById("trainLSTM").onclick = async () => {
    let log = document.getElementById("aiLog");

    log.textContent = "Обучение LSTM...\n";

    let pts = [0,1,2,3,4,5,6,7,8]; // Демо данные
    let model = await trainLSTMmodel(pts);

    log.textContent += "Готово. Прогноз: " + model.predict(tf.tensor([pts.slice(0,5)]).expandDims(-1)).dataSync()[0];
};
