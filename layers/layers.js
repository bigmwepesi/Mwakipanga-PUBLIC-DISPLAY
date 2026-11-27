var wms_layers = [];


        var lyr_GoogleHybrid_0 = new ol.layer.Tile({
            'title': 'Google Hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_MpangowaMatumiziyaArdhi_1 = new ol.format.GeoJSON();
var features_MpangowaMatumiziyaArdhi_1 = format_MpangowaMatumiziyaArdhi_1.readFeatures(json_MpangowaMatumiziyaArdhi_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MpangowaMatumiziyaArdhi_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MpangowaMatumiziyaArdhi_1.addFeatures(features_MpangowaMatumiziyaArdhi_1);
var lyr_MpangowaMatumiziyaArdhi_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MpangowaMatumiziyaArdhi_1, 
                style: style_MpangowaMatumiziyaArdhi_1,
                popuplayertitle: 'Mpango wa Matumizi ya Ardhi',
                interactive: true,
                title: '<img src="styles/legend/MpangowaMatumiziyaArdhi_1.png" /> Mpango wa Matumizi ya Ardhi'
            });
var format_MashambaSafi_2 = new ol.format.GeoJSON();
var features_MashambaSafi_2 = format_MashambaSafi_2.readFeatures(json_MashambaSafi_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MashambaSafi_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MashambaSafi_2.addFeatures(features_MashambaSafi_2);
var lyr_MashambaSafi_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MashambaSafi_2, 
                style: style_MashambaSafi_2,
                popuplayertitle: 'Mashamba Safi',
                interactive: true,
                title: '<img src="styles/legend/MashambaSafi_2.png" /> Mashamba Safi'
            });
var format_Migogoro_3 = new ol.format.GeoJSON();
var features_Migogoro_3 = format_Migogoro_3.readFeatures(json_Migogoro_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Migogoro_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Migogoro_3.addFeatures(features_Migogoro_3);
var lyr_Migogoro_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Migogoro_3, 
                style: style_Migogoro_3,
                popuplayertitle: 'Migogoro',
                interactive: true,
                title: '<img src="styles/legend/Migogoro_3.png" /> Migogoro'
            });

lyr_GoogleHybrid_0.setVisible(true);lyr_MpangowaMatumiziyaArdhi_1.setVisible(true);lyr_MashambaSafi_2.setVisible(true);lyr_Migogoro_3.setVisible(true);
var layersList = [lyr_GoogleHybrid_0,lyr_MpangowaMatumiziyaArdhi_1,lyr_MashambaSafi_2,lyr_Migogoro_3];
lyr_MpangowaMatumiziyaArdhi_1.set('fieldAliases', {'Id': 'Id', 'Tumizi2': 'Tumizi2', 'Tumizi1': 'Tumizi1', 'Ukubwa': 'Ukubwa', });
lyr_MashambaSafi_2.set('fieldAliases', {'PID': 'PID', 'CLAIM_NO': 'CLAIM_NO', 'DATE_': 'DATE_', 'PARAS': 'PARAS', 'VILLAGE': 'VILLAGE', 'HAMLET': 'HAMLET', 'PARTIES': 'PARTIES', 'Kitongoji': 'Kitongoji', 'Matumizi_y': 'Matumizi_y', 'Umiliki': 'Umiliki', 'Topolijia': 'Topolijia', 'Majira_ya_': 'Majira_ya_', 'Shahidi_wa': 'Shahidi_wa', 'Kaskazini': 'Kaskazini', 'Kusini': 'Kusini', 'Magharibi': 'Magharibi', 'Wenza': 'Wenza', 'Watoto': 'Watoto', 'Wengineo': 'Wengineo', 'Mashariki': 'Mashariki', 'Haki_ya_Nj': 'Haki_ya_Nj', 'Kijiji': 'Kijiji', 'Shahidi__1': 'Shahidi__1', 'Toa_maoni_': 'Toa_maoni_', 'Allowed': 'Allowed', 'layer': 'layer', 'path': 'path', });
lyr_Migogoro_3.set('fieldAliases', {'PID': 'PID', 'CLAIM_NO': 'CLAIM_NO', 'DATE_': 'DATE_', 'PARAS': 'PARAS', 'VILLAGE': 'VILLAGE', 'HAMLET': 'HAMLET', 'PARTIES': 'PARTIES', 'Kitongoji': 'Kitongoji', 'Matumizi_y': 'Matumizi_y', 'Umiliki': 'Umiliki', 'Topolijia': 'Topolijia', 'Majira_ya_': 'Majira_ya_', 'Shahidi_wa': 'Shahidi_wa', 'Kaskazini': 'Kaskazini', 'Kusini': 'Kusini', 'Magharibi': 'Magharibi', 'Wenza': 'Wenza', 'Watoto': 'Watoto', 'Wengineo': 'Wengineo', 'Mashariki': 'Mashariki', 'Haki_ya_Nj': 'Haki_ya_Nj', 'Kijiji': 'Kijiji', 'Shahidi__1': 'Shahidi__1', 'Toa_maoni_': 'Toa_maoni_', 'Allowed': 'Allowed', 'layer': 'layer', 'path': 'path', });
lyr_MpangowaMatumiziyaArdhi_1.set('fieldImages', {'Id': 'Range', 'Tumizi2': 'TextEdit', 'Tumizi1': 'TextEdit', 'Ukubwa': 'TextEdit', });
lyr_MashambaSafi_2.set('fieldImages', {'PID': 'TextEdit', 'CLAIM_NO': 'TextEdit', 'DATE_': 'TextEdit', 'PARAS': 'TextEdit', 'VILLAGE': 'TextEdit', 'HAMLET': 'TextEdit', 'PARTIES': 'TextEdit', 'Kitongoji': 'TextEdit', 'Matumizi_y': 'TextEdit', 'Umiliki': 'TextEdit', 'Topolijia': 'TextEdit', 'Majira_ya_': 'TextEdit', 'Shahidi_wa': 'TextEdit', 'Kaskazini': 'TextEdit', 'Kusini': 'TextEdit', 'Magharibi': 'TextEdit', 'Wenza': 'TextEdit', 'Watoto': 'TextEdit', 'Wengineo': 'TextEdit', 'Mashariki': 'TextEdit', 'Haki_ya_Nj': 'TextEdit', 'Kijiji': 'TextEdit', 'Shahidi__1': 'TextEdit', 'Toa_maoni_': 'TextEdit', 'Allowed': 'Range', 'layer': 'TextEdit', 'path': 'TextEdit', });
lyr_Migogoro_3.set('fieldImages', {'PID': 'TextEdit', 'CLAIM_NO': 'TextEdit', 'DATE_': 'TextEdit', 'PARAS': 'TextEdit', 'VILLAGE': 'TextEdit', 'HAMLET': 'TextEdit', 'PARTIES': 'TextEdit', 'Kitongoji': 'TextEdit', 'Matumizi_y': 'TextEdit', 'Umiliki': 'TextEdit', 'Topolijia': 'TextEdit', 'Majira_ya_': 'TextEdit', 'Shahidi_wa': 'TextEdit', 'Kaskazini': 'TextEdit', 'Kusini': 'TextEdit', 'Magharibi': 'TextEdit', 'Wenza': 'TextEdit', 'Watoto': 'TextEdit', 'Wengineo': 'TextEdit', 'Mashariki': 'TextEdit', 'Haki_ya_Nj': 'TextEdit', 'Kijiji': 'TextEdit', 'Shahidi__1': 'TextEdit', 'Toa_maoni_': 'TextEdit', 'Allowed': 'Range', 'layer': 'TextEdit', 'path': 'TextEdit', });
lyr_MpangowaMatumiziyaArdhi_1.set('fieldLabels', {'Id': 'no label', 'Tumizi2': 'inline label - always visible', 'Tumizi1': 'no label', 'Ukubwa': 'no label', });
lyr_MashambaSafi_2.set('fieldLabels', {'PID': 'no label', 'CLAIM_NO': 'inline label - always visible', 'DATE_': 'no label', 'PARAS': 'no label', 'VILLAGE': 'no label', 'HAMLET': 'no label', 'PARTIES': 'inline label - always visible', 'Kitongoji': 'no label', 'Matumizi_y': 'no label', 'Umiliki': 'no label', 'Topolijia': 'no label', 'Majira_ya_': 'no label', 'Shahidi_wa': 'no label', 'Kaskazini': 'no label', 'Kusini': 'no label', 'Magharibi': 'no label', 'Wenza': 'no label', 'Watoto': 'no label', 'Wengineo': 'no label', 'Mashariki': 'no label', 'Haki_ya_Nj': 'no label', 'Kijiji': 'no label', 'Shahidi__1': 'no label', 'Toa_maoni_': 'no label', 'Allowed': 'no label', 'layer': 'no label', 'path': 'no label', });
lyr_Migogoro_3.set('fieldLabels', {'PID': 'no label', 'CLAIM_NO': 'inline label - always visible', 'DATE_': 'no label', 'PARAS': 'no label', 'VILLAGE': 'no label', 'HAMLET': 'no label', 'PARTIES': 'inline label - always visible', 'Kitongoji': 'no label', 'Matumizi_y': 'no label', 'Umiliki': 'no label', 'Topolijia': 'no label', 'Majira_ya_': 'no label', 'Shahidi_wa': 'no label', 'Kaskazini': 'no label', 'Kusini': 'no label', 'Magharibi': 'no label', 'Wenza': 'no label', 'Watoto': 'no label', 'Wengineo': 'no label', 'Mashariki': 'no label', 'Haki_ya_Nj': 'no label', 'Kijiji': 'no label', 'Shahidi__1': 'no label', 'Toa_maoni_': 'no label', 'Allowed': 'no label', 'layer': 'no label', 'path': 'no label', });
lyr_Migogoro_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});