var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Sitiosdedetencinytortura_1 = new ol.format.GeoJSON();
var features_Sitiosdedetencinytortura_1 = format_Sitiosdedetencinytortura_1.readFeatures(json_Sitiosdedetencinytortura_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Sitiosdedetencinytortura_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Sitiosdedetencinytortura_1.addFeatures(features_Sitiosdedetencinytortura_1);
var lyr_Sitiosdedetencinytortura_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Sitiosdedetencinytortura_1, 
                style: style_Sitiosdedetencinytortura_1,
                popuplayertitle: 'Sitios de detención y tortura',
                interactive: true,
    title: 'Sitios de detención y tortura<br />\
    <img src="styles/legend/Sitiosdedetencinytortura_1_0.png" /> 15ª Zona Militar<br />\
    <img src="styles/legend/Sitiosdedetencinytortura_1_1.png" /> 32 Batallón de Infantería<br />\
    <img src="styles/legend/Sitiosdedetencinytortura_1_2.png" /> Barranca de Oblatos<br />\
    <img src="styles/legend/Sitiosdedetencinytortura_1_3.png" /> Comisaría de la Policía de Guadalajara<br />\
    <img src="styles/legend/Sitiosdedetencinytortura_1_4.png" /> Cuartel del ejército<br />\
    <img src="styles/legend/Sitiosdedetencinytortura_1_5.png" /> Dirección Federal de Seguridad<br />\
    <img src="styles/legend/Sitiosdedetencinytortura_1_6.png" /> Ex Sede de la 15ª zona militar<br />\
    <img src="styles/legend/Sitiosdedetencinytortura_1_7.png" /> Federación de Estudiantes de Guadalajara<br />\
    <img src="styles/legend/Sitiosdedetencinytortura_1_8.png" /> Palacio Federal de Guadalajara<br />\
    <img src="styles/legend/Sitiosdedetencinytortura_1_9.png" /> Presa de Osorio<br />\
    <img src="styles/legend/Sitiosdedetencinytortura_1_10.png" /> Procuraduría General de la República<br />\
    <img src="styles/legend/Sitiosdedetencinytortura_1_11.png" /> Sede del Servicio Secreto<br />' });
var format_ColoniaMorelos_2 = new ol.format.GeoJSON();
var features_ColoniaMorelos_2 = format_ColoniaMorelos_2.readFeatures(json_ColoniaMorelos_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ColoniaMorelos_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ColoniaMorelos_2.addFeatures(features_ColoniaMorelos_2);
var lyr_ColoniaMorelos_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ColoniaMorelos_2, 
                style: style_ColoniaMorelos_2,
                popuplayertitle: 'Colonia Morelos',
                interactive: true,
                title: '<img src="styles/legend/ColoniaMorelos_2.png" /> Colonia Morelos'
            });
var format_ColoniaElZapote_3 = new ol.format.GeoJSON();
var features_ColoniaElZapote_3 = format_ColoniaElZapote_3.readFeatures(json_ColoniaElZapote_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ColoniaElZapote_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ColoniaElZapote_3.addFeatures(features_ColoniaElZapote_3);
var lyr_ColoniaElZapote_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ColoniaElZapote_3, 
                style: style_ColoniaElZapote_3,
                popuplayertitle: 'Colonia El Zapote',
                interactive: true,
                title: '<img src="styles/legend/ColoniaElZapote_3.png" /> Colonia El Zapote'
            });
var format_ColoniaOblatos_4 = new ol.format.GeoJSON();
var features_ColoniaOblatos_4 = format_ColoniaOblatos_4.readFeatures(json_ColoniaOblatos_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ColoniaOblatos_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ColoniaOblatos_4.addFeatures(features_ColoniaOblatos_4);
var lyr_ColoniaOblatos_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ColoniaOblatos_4, 
                style: style_ColoniaOblatos_4,
                popuplayertitle: 'Colonia Oblatos',
                interactive: true,
                title: '<img src="styles/legend/ColoniaOblatos_4.png" /> Colonia Oblatos'
            });
var format_ColoniaSanAndrs_5 = new ol.format.GeoJSON();
var features_ColoniaSanAndrs_5 = format_ColoniaSanAndrs_5.readFeatures(json_ColoniaSanAndrs_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ColoniaSanAndrs_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ColoniaSanAndrs_5.addFeatures(features_ColoniaSanAndrs_5);
var lyr_ColoniaSanAndrs_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ColoniaSanAndrs_5, 
                style: style_ColoniaSanAndrs_5,
                popuplayertitle: 'Colonia San Andrés',
                interactive: true,
                title: '<img src="styles/legend/ColoniaSanAndrs_5.png" /> Colonia San Andrés'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_Sitiosdedetencinytortura_1.setVisible(true);lyr_ColoniaMorelos_2.setVisible(true);lyr_ColoniaElZapote_3.setVisible(true);lyr_ColoniaOblatos_4.setVisible(true);lyr_ColoniaSanAndrs_5.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_Sitiosdedetencinytortura_1,lyr_ColoniaMorelos_2,lyr_ColoniaElZapote_3,lyr_ColoniaOblatos_4,lyr_ColoniaSanAndrs_5];
lyr_Sitiosdedetencinytortura_1.set('fieldAliases', {'Lugar': 'Lugar', 'Dirección': 'Dirección', 'Latitud': 'Latitud', 'Longitud': 'Longitud', });
lyr_ColoniaMorelos_2.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'FID_Coloni': 'FID_Coloni', 'NOMBRE': 'NOMBRE', 'FID_Colo_1': 'FID_Colo_1', 'NOMBRE_1': 'NOMBRE_1', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_ColoniaElZapote_3.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NOMBRE': 'NOMBRE', });
lyr_ColoniaOblatos_4.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NOMBRE': 'NOMBRE', });
lyr_ColoniaSanAndrs_5.set('fieldAliases', {'NOMBRE': 'NOMBRE', });
lyr_Sitiosdedetencinytortura_1.set('fieldImages', {'Lugar': 'TextEdit', 'Dirección': 'TextEdit', 'Latitud': 'TextEdit', 'Longitud': 'TextEdit', });
lyr_ColoniaMorelos_2.set('fieldImages', {'OBJECTID': 'Range', 'FID_Coloni': 'Range', 'NOMBRE': 'TextEdit', 'FID_Colo_1': 'Range', 'NOMBRE_1': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_ColoniaElZapote_3.set('fieldImages', {'OBJECTID': 'Range', 'NOMBRE': 'TextEdit', });
lyr_ColoniaOblatos_4.set('fieldImages', {'OBJECTID': 'Range', 'NOMBRE': 'TextEdit', });
lyr_ColoniaSanAndrs_5.set('fieldImages', {'NOMBRE': 'TextEdit', });
lyr_Sitiosdedetencinytortura_1.set('fieldLabels', {'Lugar': 'no label', 'Dirección': 'no label', 'Latitud': 'no label', 'Longitud': 'no label', });
lyr_ColoniaMorelos_2.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'FID_Coloni': 'no label', 'NOMBRE': 'inline label - always visible', 'FID_Colo_1': 'no label', 'NOMBRE_1': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', });
lyr_ColoniaElZapote_3.set('fieldLabels', {'OBJECTID': 'no label', 'NOMBRE': 'inline label - always visible', });
lyr_ColoniaOblatos_4.set('fieldLabels', {'OBJECTID': 'no label', 'NOMBRE': 'inline label - always visible', });
lyr_ColoniaSanAndrs_5.set('fieldLabels', {'NOMBRE': 'inline label - always visible', });
lyr_ColoniaSanAndrs_5.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});