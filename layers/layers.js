var wms_layers = [];


        var lyr_GoogleMaps_0 = new ol.layer.Tile({
            'title': 'Google Maps',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}'
            })
        });
var format_JALAN_1 = new ol.format.GeoJSON();
var features_JALAN_1 = format_JALAN_1.readFeatures(json_JALAN_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JALAN_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JALAN_1.addFeatures(features_JALAN_1);
var lyr_JALAN_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JALAN_1, 
                style: style_JALAN_1,
                popuplayertitle: 'JALAN',
                interactive: true,
                title: '<img src="styles/legend/JALAN_1.png" /> JALAN'
            });
var format_BANGUNAN_2 = new ol.format.GeoJSON();
var features_BANGUNAN_2 = format_BANGUNAN_2.readFeatures(json_BANGUNAN_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BANGUNAN_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BANGUNAN_2.addFeatures(features_BANGUNAN_2);
var lyr_BANGUNAN_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BANGUNAN_2, 
                style: style_BANGUNAN_2,
                popuplayertitle: 'BANGUNAN',
                interactive: true,
                title: '<img src="styles/legend/BANGUNAN_2.png" /> BANGUNAN'
            });
var format_DesaSumatera_3 = new ol.format.GeoJSON();
var features_DesaSumatera_3 = format_DesaSumatera_3.readFeatures(json_DesaSumatera_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DesaSumatera_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DesaSumatera_3.addFeatures(features_DesaSumatera_3);
var lyr_DesaSumatera_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DesaSumatera_3, 
                style: style_DesaSumatera_3,
                popuplayertitle: 'Desa Sumatera',
                interactive: true,
                title: '<img src="styles/legend/DesaSumatera_3.png" /> Desa Sumatera'
            });

lyr_GoogleMaps_0.setVisible(true);lyr_JALAN_1.setVisible(true);lyr_BANGUNAN_2.setVisible(true);lyr_DesaSumatera_3.setVisible(true);
var layersList = [lyr_GoogleMaps_0,lyr_JALAN_1,lyr_BANGUNAN_2,lyr_DesaSumatera_3];
lyr_JALAN_1.set('fieldAliases', {'id': 'id', 'NAMA-JL': 'NAMA-JL', 'JENIS-JL': 'JENIS-JL', 'PANJANG-JL': 'PANJANG-JL', });
lyr_BANGUNAN_2.set('fieldAliases', {'id': 'id', 'NAMA-BGN': 'NAMA-BGN', 'LUAS-BGN': 'LUAS-BGN', 'fOTO': 'fOTO', });
lyr_DesaSumatera_3.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'KD_PROV': 'KD_PROV', 'KD_KABKOTA': 'KD_KABKOTA', 'KD_KEC': 'KD_KEC', 'KD_DESA': 'KD_DESA', 'NM_PROV': 'NM_PROV', 'NM_KABKOTA': 'NM_KABKOTA', 'NM_KEC': 'NM_KEC', 'NM_DESA': 'NM_DESA', 'LUAS_DESA': 'LUAS_DESA', });
lyr_JALAN_1.set('fieldImages', {'id': 'TextEdit', 'NAMA-JL': 'TextEdit', 'JENIS-JL': 'TextEdit', 'PANJANG-JL': 'TextEdit', });
lyr_BANGUNAN_2.set('fieldImages', {'id': 'TextEdit', 'NAMA-BGN': 'TextEdit', 'LUAS-BGN': 'TextEdit', 'fOTO': 'ExternalResource', });
lyr_DesaSumatera_3.set('fieldImages', {'OBJECTID': 'TextEdit', 'KD_PROV': 'TextEdit', 'KD_KABKOTA': 'TextEdit', 'KD_KEC': 'TextEdit', 'KD_DESA': 'TextEdit', 'NM_PROV': 'TextEdit', 'NM_KABKOTA': 'TextEdit', 'NM_KEC': 'TextEdit', 'NM_DESA': 'TextEdit', 'LUAS_DESA': 'TextEdit', });
lyr_JALAN_1.set('fieldLabels', {'id': 'no label', 'NAMA-JL': 'no label', 'JENIS-JL': 'no label', 'PANJANG-JL': 'no label', });
lyr_BANGUNAN_2.set('fieldLabels', {'id': 'no label', 'NAMA-BGN': 'no label', 'LUAS-BGN': 'no label', 'fOTO': 'no label', });
lyr_DesaSumatera_3.set('fieldLabels', {'OBJECTID': 'no label', 'KD_PROV': 'no label', 'KD_KABKOTA': 'no label', 'KD_KEC': 'no label', 'KD_DESA': 'no label', 'NM_PROV': 'no label', 'NM_KABKOTA': 'no label', 'NM_KEC': 'no label', 'NM_DESA': 'no label', 'LUAS_DESA': 'no label', });
lyr_DesaSumatera_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});