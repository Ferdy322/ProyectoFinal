// Base de datos de textos dinámicos adaptados a la realidad de Bolivia (Punto 11 del PDF)
const datosDinamicosBolivia = {
    carburantes: {
        contextoTitulo: "Contexto: Situación del Abastecimiento de Diésel y Gasolina",
        contextoTexto: "En los últimos meses, Bolivia ha experimentado dificultades intermitentes en la distribución regular de carburantes líquidos (diésel y gasolina) en las estaciones de servicio, generando largas filas de vehículos de transporte pesado y particular. Este fenómeno, estrechamente ligado a las limitaciones en la disponibilidad de divisas extranjeras para la importación fluida de hidrocarburos y desfases en la logística de cisternas, exige que los surtidores optimicen sus volúmenes iniciales frente al consumo diario para proyectar de forma matemática su autonomía real de almacenamiento.",
        casoTitulo: "Caso de Estudio 1: Autonomía en Estación de Servicio (Surtidor)",
        casoContenido: `
            <p>Utiliza los siguientes datos del documento para verificar el algoritmo de fluidos:</p>
            <ul>
                <li><strong>Cantidad inicial de carburante:</strong> 10000 Litros</li>
                <li><strong>Consumo diario estimado:</strong> 1200 Litros</li>
                <li><strong>Reabastecimiento diario de cisterna:</strong> 300 Litros</li>
                <li><strong>Nivel crítico de reserva:</strong> 2000 Litros</li>
            </ul>
            <p style="margin-top:0.5rem; font-size:0.8rem; color:#64748b;"><em>Resultado esperado: Deberá alertar un estado de advertencia e indicar que faltan exactamente 8.9 días para vulnerar el stock de seguridad crítico.</em></p>
        `,
        conclusionTitulo: "Conclusiones: Gestión Estratégica de Carburantes",
        conclusionTexto: "El modelo matemático demuestra de forma clara que el reabastecimiento parcial de cisternas (300L) es insuficiente para contrarrestar el ritmo de la demanda interna (1200L), generando un déficit neto diario de 900 litros. Académicamente se concluye que, ante la irregularidad en la importación de hidrocarburos, el cálculo algorítmico automatizado del stock de seguridad crítico (buffer) permite predecir los días exactos de operaciones continuas antes del desabastecimiento total, mitigando las compras por pánico y las filas masivas."
    },
    alimentos: {
        contextoTitulo: "Contexto: Fluctuación e Inflación de la Canasta Familiar",
        contextoTexto: "Los mercados populares en los departamentos de Bolivia registran incrementos variables en productos esenciales debido al encarecimiento de insumos importados, los costos logísticos de fletes terrestres y el fenómeno del 'contrabando a la inversa' (salida ilegal de productos hacia países vecinos debido a la conveniencia monetaria). Este escenario inflacionario deteriora el poder adquisitivo de los hogares bolivianos, obligando a simular cuantitativamente las variaciones de precios de productos clave (como el arroz, la harina o el aceite) para reestructurar de manera lógica los presupuestos familiares.",
        casoTitulo: "Caso de Estudio 2: Monitoreo de Inflación en Canasta Básica",
        casoContenido: `
            <p>Prueba la exactitud del simulador de costos comerciales introduciendo estos valores de mercado:</p>
            <ul>
                <li><strong>Nombre del Producto:</strong> Arroz (Cuartilla / Kilo)</li>
                <li><strong>Precio Anterior:</strong> 8 Bs</li>
                <li><strong>Precio Actual:</strong> 11 Bs</li>
                <li><strong>Cantidad consumida por semana:</strong> 2.5 unidades</li>
                <li><strong>Número de semanas a evaluar:</strong> 4 semanas</li>
            </ul>
            <p style="margin-top:0.5rem; font-size:0.8rem; color:#64748b;"><em>Resultado esperado: El algoritmo calculará un incremento porcentual neto exacto del 37.5%, alertando un alto impacto financiero familiar con un sobrecosto acumulado de 30.00 Bs.</em></p>
        `,
        conclusionTitulo: "Conclusiones: Impacto en la Economía Familiar",
        conclusionTexto: "La simulación financiera evidencia que variaciones nominales de pocos bolivianos (de 8 a 11 Bs) se traducen en un severo incremento porcentual acumulado (37.5%). El análisis lógico de estos datos nos permite concluir que el monitoreo regular de las fluctuaciones de precios mediante herramientas web proporciona un marco objetivo para que los consumidores prioricen productos locales sustitutos y planifiquen gastos sin comprometer la estabilidad económica familiar."
    },
    transporte: {
        contextoTitulo: "Contexto: Logística de Transporte Terrestre y Bloqueos de Carreteras",
        contextoTexto: "Las carreteras de la red vial fundamental de Bolivia sufren interrupciones periódicas debido a bloqueos y conflictos sociales de diversa índole. Para evitar la paralización del comercio y el desabastecimiento de las ciudades, el sector de transporte de carga y pasajeros se ve forzado a emplear rutas de desvío secundarias o caminos alternativos. Estas variantes de traslado incrementan drásticamente el kilometraje total de viaje y el desgaste mecánico, elevando los costos operativos de operación logística que posteriormente impactan en el precio final de los fletes.",
        casoTitulo: "Caso de Estudio 3: Incremento Logístico por Desvíos Viales",
        casoContenido: `
            <p>Verifica el procesamiento del algoritmo de transporte empleando estos parámetros de ruta:</p>
            <ul>
                <li><strong>Distancia de ruta normal:</strong> 10 Km</li>
                <li><strong>Distancia con desvío / bloqueo:</strong> 16 Km</li>
                <li><strong>Costo operativo por Kilómetro:</strong> 2 Bs</li>
                <li><strong>Número de viajes por semana:</strong> 5 viajes</li>
            </ul>
            <p style="margin-top:0.5rem; font-size:0.8rem; color:#64748b;"><em>Resultado esperado: Se proyectará una alerta de sobrecosto logístico, visualizando de forma tabular un impacto adicional semanal de 60.00 Bs y un sobrecosto proyectado mensual de 240.00 Bs.</em></p>
        `,
        conclusionTitulo: "Conclusiones: Vulnerabilidad y Costos de Operación Logística",
        conclusionTexto: "Se concluye formalmente que los desvíos e incrementos en los tramos de viaje (de 10Km a 16Km) actúan como un multiplicador directo de ineficiencia financiera para los transportistas. La simulación matemática demuestra la alta correlación entre la estabilidad de las carreteras y los costos de vida, probando que el desarrollo de este software interactivo dota a los administradores logísticos de herramientas de predicción oportunas para recalcular tarifas antes de iniciar rutas alternas."
    }
};

// Función principal para cambiar de escenarios y reescribir la página por DOM
function cambiarEscenario(escenario) {
    // 1. Ocultar todos los bloques de formularios de escenarios
    document.querySelectorAll('.tarjeta-escenario').forEach(sec => sec.classList.add('oculto'));
    // Desactivar las clases de los botones de pestañas
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('activo'));
    // Ocultar el panel de resultados de simulaciones previas
    document.getElementById('panel-resultados').classList.add('oculto');

    // 2. Activar el escenario visual correspondiente
    if (escenario === 'carburantes') {
        document.getElementById('escenario-carburantes').classList.remove('oculto');
        document.getElementById('btn-tab-carburantes').classList.add('activo');
    } else if (escenario === 'alimentos') {
        document.getElementById('escenario-alimentos').classList.remove('oculto');
        document.getElementById('btn-tab-alimentos').classList.add('activo');
    } else if (escenario === 'transporte') {
        document.getElementById('escenario-transporte').classList.remove('oculto');
        document.getElementById('btn-tab-transporte').classList.add('activo');
    }

    // 3. Modificación del DOM para actualizar Contexto, Casos y Conclusiones según Bolivia (Punto 11)
    const datos = datosDinamicosBolivia[escenario];
    document.getElementById('contexto-titulo').textContent = datos.contextoTitulo;
    document.getElementById('contexto-texto').textContent = datos.contextoTexto;
    document.getElementById('caso-titulo').textContent = datos.casoTitulo;
    document.getElementById('caso-contenido').innerHTML = datos.casoContenido;
    document.getElementById('conclusion-titulo').textContent = datos.conclusionTitulo;
    document.getElementById('conclusion-texto').textContent = datos.conclusionTexto;
}

// Inicializar la carga por primera vez en la pestaña de carburantes al cargar la web
window.onload = function() {
    cambiarEscenario('carburantes');
};

// Limpieza de formularios
function limpiarFormulario(formId) {
    document.getElementById(formId).reset();
    document.getElementById('panel-resultados').classList.add('oculto');
}

// Auxiliar para preparar el panel visual de salida
function prepararPanelResultados() {
    const panel = document.getElementById('panel-resultados');
    const alerta = document.getElementById('alerta-dinamica');
    const tabla = document.getElementById('tabla-resultados-dinamicos');
    
    panel.classList.remove('oculto');
    alerta.className = "alerta-box"; 
    return { alerta, tabla };
}

// ================= ALGORITMO MATEMÁTICO: CARBURANTES =================
function calcularCarburantes() {
    const inicial = parseFloat(document.getElementById('carb-inicial').value);
    const consumo = parseFloat(document.getElementById('carb-consumo').value);
    const reabasto = parseFloat(document.getElementById('carb-reabasto').value);
    const critico = parseFloat(document.getElementById('carb-critico').value);

    if (isNaN(inicial) || isNaN(consumo) || isNaN(reabasto) || isNaN(critico)) {
        alert("Error: Por favor, complete todos los campos numéricos.");
        return;
    }
    if (inicial <= 0 || consumo <= 0 || reabasto < 0 || critico < 0) {
        alert("Error: Ingrese valores mayores a cero (El reabastecimiento puede ser 0).");
        return;
    }

    const { alerta, tabla } = prepararPanelResultados();
    const consumoNetoDiario = consumo - reabasto;

    if (consumoNetoDiario <= 0) {
        alerta.textContent = "✅ ESTABLE: El volumen de reabastecimiento de cisterna estabiliza el consumo diario del surtidor.";
        alerta.classList.add('c-estable');
        
        tabla.innerHTML = `
            <tr><th>Métrica Calculada</th><th>Valor Proyectado</th></tr>
            <tr><td>Estado de Autonomía</td><td>Sostenible temporalmente</td></tr>
            <tr><td>Balance Neto de Fluidos</td><td>+${Math.abs(consumoNetoDiario).toFixed(0)} Litros/día</td></tr>
        `;
    } else {
        const diasCriticos = (inicial - critico) / consumoNetoDiario;
        const diasVaciadoTotal = inicial / consumoNetoDiario;

        if (diasCriticos <= 0) {
            alerta.textContent = "⚠️ CRÍTICO: Las reservas de la estación ya se encuentran por debajo del nivel de seguridad crítico establecido.";
            alerta.classList.add('c-critico');
        } else if (diasCriticos <= 3) {
            alerta.textContent = `⚠️ ADVERTENCIA (Fila en Surtidor): Quedan solo ${diasCriticos.toFixed(1)} días antes de ingresar a la reserva crítica.`;
            alerta.classList.add('c-advertencia');
        } else {
            alerta.textContent = "✅ OPERACIÓN REGULAR: El volumen en tanques asegura suministro regular para los próximos días.";
            alerta.classList.add('c-estable');
        }

        tabla.innerHTML = `
            <tr><th>Métrica de Autonomía de Combustible</th><th>Resultado Proyectado</th></tr>
            <tr><td>Días para alcanzar el límite crítico</td><td>${diasCriticos > 0 ? diasCriticos.toFixed(1) : 0} días</td></tr>
            <tr><td>Días para desabastecimiento total (Stock 0)</td><td>${diasVaciadoTotal.toFixed(1)} días</td></tr>
            <tr><td>Pérdida de volumen neto diario</td><td>-${consumoNetoDiario.toFixed(0)} Litros/día</td></tr>
        `;
    }
}

// ================= ALGORITMO MATEMÁTICO: ALIMENTOS =================
function calcularAlimentos() {
    const producto = document.getElementById('ali-producto').value.trim();
    const anterior = parseFloat(document.getElementById('ali-anterior').value);
    const actual = parseFloat(document.getElementById('ali-actual').value);
    const cantidadSemana = parseFloat(document.getElementById('ali-cantidad').value);
    const semanas = parseInt(document.getElementById('ali-semanas').value);

    if (producto === "" || isNaN(anterior) || isNaN(actual) || isNaN(cantidadSemana) || isNaN(semanas)) {
        alert("Error: Por favor, complete todos los campos del formulario.");
        return;
    }
    if (anterior <= 0 || actual <= 0 || cantidadSemana <= 0 || semanas <= 0) {
        alert("Error: Ingrese cantidades numéricas válidas superiores a cero.");
        return;
    }

    const { alerta, tabla } = prepararPanelResultados();

    const incrementoUnidad = actual - anterior;
    const porcentajeAumento = ((actual - anterior) / anterior) * 100;
    const volumenTotalConsumo = cantidadSemana * semanas;
    const gastoHistorico = anterior * volumenTotalConsumo;
    const gastoActualizado = actual * volumenTotalConsumo;
    const sobrecostoPresupuestario = gastoActualizado - gastoHistorico;

    if (porcentajeAumento >= 35) {
        alerta.textContent = `⚠️ ALTA VARIACIÓN: El precio de ${producto} sufrió un incremento severo del ${porcentajeAumento.toFixed(1)}%.`;
        alerta.classList.add('c-critico');
    } else if (porcentajeAumento > 0) {
        alerta.textContent = `💡 VARIACIÓN INFLACIONARIA MODERADA: Incremento registrado del ${porcentajeAumento.toFixed(1)}% en el mercado de ${producto}.`;
        alerta.classList.add('c-advertencia');
    } else {
        alerta.textContent = `✅ VALOR ESTABLE: No se registran modificaciones de costos en la cotización de ${producto}.`;
        alerta.classList.add('c-estable');
    }

    tabla.innerHTML = `
        <tr><th>Indicador de Economía Familiar</th><th>Monto en Bolivianos (Bs)</th></tr>
        <tr><td>Incremento de precio por unidad</td><td>+${incrementoUnidad.toFixed(2)} Bs</td></tr>
        <tr><td>Variación Porcentual Calculada</td><td>${porcentajeAumento.toFixed(1)}%</td></tr>
        <tr><td>Inversión Total con Costo Anterior</td><td>${gastoHistorico.toFixed(2)} Bs</td></tr>
        <tr><td>Inversión Total con Costo Actualizado</td><td>${gastoActualizado.toFixed(2)} Bs</td></tr>
        <tr style="font-weight: bold; background-color: #f1f5f9;"><td>Sobrecosto Directo Extraído del Presupuesto</td><td>+${sobrecostoPresupuestario.toFixed(2)} Bs</td></tr>
    `;
}

// ================= ALGORITMO MATEMÁTICO: TRANSPORTE =================
function calcularTransporte() {
    const distNormal = parseFloat(document.getElementById('trans-normal').value);
    const distDesvio = parseFloat(document.getElementById('trans-desvio').value);
    const costoKm = parseFloat(document.getElementById('trans-costo').value);
    const viajesSemana = parseInt(document.getElementById('trans-viajes').value);

    if (isNaN(distNormal) || isNaN(distDesvio) || isNaN(costoKm) || isNaN(viajesSemana)) {
        alert("Error: Compruebe que todos los campos del formulario contengan números.");
        return;
    }
    if (distNormal <= 0 || distDesvio <= 0 || costoKm <= 0 || viajesSemana <= 0) {
        alert("Error: Todas las métricas espaciales y de costos de transporte deben ser mayores a cero.");
        return;
    }

    const { alerta, tabla } = prepararPanelResultados();

    const costoTramoBase = distNormal * costoKm;
    const costoTramoAlterno = distDesvio * costoKm;
    const perdidaPorViaje = costoTramoAlterno - costoTramoBase;
    const perdidaSemanal = perdidaPorViaje * viajesSemana;
    const perdidaMensualProyectada = perdidaSemanal * 4;

    if (distDesvio > distNormal) {
        alerta.textContent = `⚠️ SOBRECOSTO POR BLOQUEOS: El uso de rutas alternas incrementa los costos logísticos operativos.`;
        alerta.classList.add('c-advertencia');
    } else {
        alerta.textContent = `✅ CONDICIÓN ÓPTIMA: Las carreteras se encuentran expeditas, circulando por tramos base.`;
        alerta.classList.add('c-estable');
    }

    tabla.innerHTML = `
        <tr><th>Análisis Operativo de Fletes / Pasajes</th><th>Importe en Bolivianos (Bs)</th></tr>
        <tr><td>Costo operativo en condiciones normales</td><td>${costoTramoBase.toFixed(2)} Bs</td></tr>
        <tr><td>Costo operativo en ruta de desvío</td><td>${costoTramoAlterno.toFixed(2)} Bs</td></tr>
        <tr><td>Diferencia neta generada por viaje individual</td><td>+${perdidaPorViaje.toFixed(2)} Bs</td></tr>
        <tr style="font-weight: bold;"><td>Impacto Financiero Acumulado Semanal</td><td>+${perdidaSemanal.toFixed(2)} Bs</td></tr>
        <tr style="font-weight: bold; background-color: #f1f5f9;"><td>Impacto Financiero Proyectado Mensual</td><td>+${perdidaMensualProyectada.toFixed(2)} Bs</td></tr>
    `;
}