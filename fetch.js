fetch("https://opendata-ajuntament.barcelona.cat/resources/bcn/EstadisticaPadro/pad/2026/2026_pad_m_cognom.json")
    .then(response => response.json())
    .then(data => {
        console.log(data[0]);

        const cuerpo = document.getElementById("cuerpo");

        data.forEach(item => {
            const tr = document.createElement("tr");
            tr.innerHTML = `
                <td>${item.Data_Referencia}</td>
                <td>${item.COGNOM}</td>
                <td>${item.Valor}</td>
            `;
            cuerpo.appendChild(tr);
        });

        document.getElementById("total").textContent = data.length + " registros";
    })
    .catch(error => {
        console.error('Error cargando datos:', error);
        document.getElementById('total').textContent = 'No se pudo cargar la tabla.';
    });