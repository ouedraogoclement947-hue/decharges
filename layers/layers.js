var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });

        var lyr_OpenStreetMap_1 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Vectoris_2 = new ol.format.GeoJSON();
var features_Vectoris_2 = format_Vectoris_2.readFeatures(json_Vectoris_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Vectoris_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Vectoris_2.addFeatures(features_Vectoris_2);
var lyr_Vectoris_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Vectoris_2, 
                style: style_Vectoris_2,
                popuplayertitle: 'Vectorisé',
                interactive: true,
    title: 'Vectorisé<br />\
    <img src="styles/legend/Vectoris_2_0.png" /> 308 - 2000<br />\
    <img src="styles/legend/Vectoris_2_1.png" /> 2000 - 4000<br />\
    <img src="styles/legend/Vectoris_2_2.png" /> 4000 - 6000<br />\
    <img src="styles/legend/Vectoris_2_3.png" /> 6000 - 8000<br />\
    <img src="styles/legend/Vectoris_2_4.png" /> 8000 - 10000<br />\
    <img src="styles/legend/Vectoris_2_5.png" /> 10000 - 10458<br />' });
var format_Sols_Ouaga_3 = new ol.format.GeoJSON();
var features_Sols_Ouaga_3 = format_Sols_Ouaga_3.readFeatures(json_Sols_Ouaga_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Sols_Ouaga_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Sols_Ouaga_3.addFeatures(features_Sols_Ouaga_3);
var lyr_Sols_Ouaga_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Sols_Ouaga_3, 
                style: style_Sols_Ouaga_3,
                popuplayertitle: 'Sols_Ouaga',
                interactive: true,
    title: 'Sols_Ouaga<br />\
    <img src="styles/legend/Sols_Ouaga_3_0.png" /> Sols Hydromorphes<br />\
    <img src="styles/legend/Sols_Ouaga_3_1.png" /> Sols Peu Évolués<br />' });
var format_Sect_pop_couronne_Ouaga_4 = new ol.format.GeoJSON();
var features_Sect_pop_couronne_Ouaga_4 = format_Sect_pop_couronne_Ouaga_4.readFeatures(json_Sect_pop_couronne_Ouaga_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Sect_pop_couronne_Ouaga_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Sect_pop_couronne_Ouaga_4.addFeatures(features_Sect_pop_couronne_Ouaga_4);
var lyr_Sect_pop_couronne_Ouaga_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Sect_pop_couronne_Ouaga_4, 
                style: style_Sect_pop_couronne_Ouaga_4,
                popuplayertitle: 'Sect_pop_couronne_Ouaga',
                interactive: true,
                title: '<img src="styles/legend/Sect_pop_couronne_Ouaga_4.png" /> Sect_pop_couronne_Ouaga'
            });
var format_Plan_deau_Ouaga_5 = new ol.format.GeoJSON();
var features_Plan_deau_Ouaga_5 = format_Plan_deau_Ouaga_5.readFeatures(json_Plan_deau_Ouaga_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Plan_deau_Ouaga_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Plan_deau_Ouaga_5.addFeatures(features_Plan_deau_Ouaga_5);
var lyr_Plan_deau_Ouaga_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Plan_deau_Ouaga_5, 
                style: style_Plan_deau_Ouaga_5,
                popuplayertitle: 'Plan_d\'eau_Ouaga',
                interactive: true,
                title: '<img src="styles/legend/Plan_deau_Ouaga_5.png" /> Plan_d\'eau_Ouaga'
            });
var format_Bangr_weogo_6 = new ol.format.GeoJSON();
var features_Bangr_weogo_6 = format_Bangr_weogo_6.readFeatures(json_Bangr_weogo_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Bangr_weogo_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Bangr_weogo_6.addFeatures(features_Bangr_weogo_6);
var lyr_Bangr_weogo_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Bangr_weogo_6, 
                style: style_Bangr_weogo_6,
                popuplayertitle: 'Bangr_weogo',
                interactive: true,
                title: '<img src="styles/legend/Bangr_weogo_6.png" /> Bangr_weogo'
            });
var format_Ecoles_Ouaga_bon_7 = new ol.format.GeoJSON();
var features_Ecoles_Ouaga_bon_7 = format_Ecoles_Ouaga_bon_7.readFeatures(json_Ecoles_Ouaga_bon_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Ecoles_Ouaga_bon_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Ecoles_Ouaga_bon_7.addFeatures(features_Ecoles_Ouaga_bon_7);
var lyr_Ecoles_Ouaga_bon_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Ecoles_Ouaga_bon_7, 
                style: style_Ecoles_Ouaga_bon_7,
                popuplayertitle: 'Ecoles_Ouaga_bon',
                interactive: true,
                title: '<img src="styles/legend/Ecoles_Ouaga_bon_7.png" /> Ecoles_Ouaga_bon'
            });
var format_CSPS_Ouaga_8 = new ol.format.GeoJSON();
var features_CSPS_Ouaga_8 = format_CSPS_Ouaga_8.readFeatures(json_CSPS_Ouaga_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CSPS_Ouaga_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CSPS_Ouaga_8.addFeatures(features_CSPS_Ouaga_8);
var lyr_CSPS_Ouaga_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CSPS_Ouaga_8, 
                style: style_CSPS_Ouaga_8,
                popuplayertitle: 'CSPS_Ouaga',
                interactive: true,
                title: '<img src="styles/legend/CSPS_Ouaga_8.png" /> CSPS_Ouaga'
            });
var format_CCT_IR_2026_9 = new ol.format.GeoJSON();
var features_CCT_IR_2026_9 = format_CCT_IR_2026_9.readFeatures(json_CCT_IR_2026_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CCT_IR_2026_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CCT_IR_2026_9.addFeatures(features_CCT_IR_2026_9);
var lyr_CCT_IR_2026_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CCT_IR_2026_9, 
                style: style_CCT_IR_2026_9,
                popuplayertitle: 'CCT_IR_2026',
                interactive: true,
                title: '<img src="styles/legend/CCT_IR_2026_9.png" /> CCT_IR_2026'
            });
var format_CCT_SORY_2010_10 = new ol.format.GeoJSON();
var features_CCT_SORY_2010_10 = format_CCT_SORY_2010_10.readFeatures(json_CCT_SORY_2010_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CCT_SORY_2010_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CCT_SORY_2010_10.addFeatures(features_CCT_SORY_2010_10);
var lyr_CCT_SORY_2010_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CCT_SORY_2010_10, 
                style: style_CCT_SORY_2010_10,
                popuplayertitle: 'CCT_SORY_2010',
                interactive: true,
                title: '<img src="styles/legend/CCT_SORY_2010_10.png" /> CCT_SORY_2010'
            });
var format_CCT_JAG_1987_11 = new ol.format.GeoJSON();
var features_CCT_JAG_1987_11 = format_CCT_JAG_1987_11.readFeatures(json_CCT_JAG_1987_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CCT_JAG_1987_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CCT_JAG_1987_11.addFeatures(features_CCT_JAG_1987_11);
var lyr_CCT_JAG_1987_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CCT_JAG_1987_11, 
                style: style_CCT_JAG_1987_11,
                popuplayertitle: 'CCT_JAG_1987',
                interactive: true,
                title: '<img src="styles/legend/CCT_JAG_1987_11.png" /> CCT_JAG_1987'
            });
var format_Depot_sauvage_2026_12 = new ol.format.GeoJSON();
var features_Depot_sauvage_2026_12 = format_Depot_sauvage_2026_12.readFeatures(json_Depot_sauvage_2026_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Depot_sauvage_2026_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Depot_sauvage_2026_12.addFeatures(features_Depot_sauvage_2026_12);
var lyr_Depot_sauvage_2026_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Depot_sauvage_2026_12, 
                style: style_Depot_sauvage_2026_12,
                popuplayertitle: 'Depot_sauvage_2026',
                interactive: true,
                title: '<img src="styles/legend/Depot_sauvage_2026_12.png" /> Depot_sauvage_2026'
            });
var format_Depot_sauvage_2010_13 = new ol.format.GeoJSON();
var features_Depot_sauvage_2010_13 = format_Depot_sauvage_2010_13.readFeatures(json_Depot_sauvage_2010_13, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Depot_sauvage_2010_13 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Depot_sauvage_2010_13.addFeatures(features_Depot_sauvage_2010_13);
var lyr_Depot_sauvage_2010_13 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Depot_sauvage_2010_13, 
                style: style_Depot_sauvage_2010_13,
                popuplayertitle: 'Depot_sauvage_2010',
                interactive: true,
                title: '<img src="styles/legend/Depot_sauvage_2010_13.png" /> Depot_sauvage_2010'
            });
var format_Depot_sauvage_1987_14 = new ol.format.GeoJSON();
var features_Depot_sauvage_1987_14 = format_Depot_sauvage_1987_14.readFeatures(json_Depot_sauvage_1987_14, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Depot_sauvage_1987_14 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Depot_sauvage_1987_14.addFeatures(features_Depot_sauvage_1987_14);
var lyr_Depot_sauvage_1987_14 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Depot_sauvage_1987_14, 
                style: style_Depot_sauvage_1987_14,
                popuplayertitle: 'Depot_sauvage_1987',
                interactive: true,
                title: '<img src="styles/legend/Depot_sauvage_1987_14.png" /> Depot_sauvage_1987'
            });
var format_Pop_secteur_Ouaga_15 = new ol.format.GeoJSON();
var features_Pop_secteur_Ouaga_15 = format_Pop_secteur_Ouaga_15.readFeatures(json_Pop_secteur_Ouaga_15, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Pop_secteur_Ouaga_15 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Pop_secteur_Ouaga_15.addFeatures(features_Pop_secteur_Ouaga_15);
var lyr_Pop_secteur_Ouaga_15 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Pop_secteur_Ouaga_15, 
                style: style_Pop_secteur_Ouaga_15,
                popuplayertitle: 'Pop_secteur_Ouaga',
                interactive: true,
    title: 'Pop_secteur_Ouaga<br />\
    <img src="styles/legend/Pop_secteur_Ouaga_15_0.png" /> 1740 - 20000<br />\
    <img src="styles/legend/Pop_secteur_Ouaga_15_1.png" /> 20000 - 40000<br />\
    <img src="styles/legend/Pop_secteur_Ouaga_15_2.png" /> 40000 - 60000<br />\
    <img src="styles/legend/Pop_secteur_Ouaga_15_3.png" /> 60000 - 80000<br />\
    <img src="styles/legend/Pop_secteur_Ouaga_15_4.png" /> 80000 - 89722<br />' });
var format_Limites_communes_voisines_16 = new ol.format.GeoJSON();
var features_Limites_communes_voisines_16 = format_Limites_communes_voisines_16.readFeatures(json_Limites_communes_voisines_16, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Limites_communes_voisines_16 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Limites_communes_voisines_16.addFeatures(features_Limites_communes_voisines_16);
var lyr_Limites_communes_voisines_16 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Limites_communes_voisines_16, 
                style: style_Limites_communes_voisines_16,
                popuplayertitle: 'Limites_communes_voisines',
                interactive: true,
                title: '<img src="styles/legend/Limites_communes_voisines_16.png" /> Limites_communes_voisines'
            });
var format_Pistes_Ouaga_17 = new ol.format.GeoJSON();
var features_Pistes_Ouaga_17 = format_Pistes_Ouaga_17.readFeatures(json_Pistes_Ouaga_17, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Pistes_Ouaga_17 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Pistes_Ouaga_17.addFeatures(features_Pistes_Ouaga_17);
var lyr_Pistes_Ouaga_17 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Pistes_Ouaga_17, 
                style: style_Pistes_Ouaga_17,
                popuplayertitle: 'Pistes_Ouaga',
                interactive: true,
                title: '<img src="styles/legend/Pistes_Ouaga_17.png" /> Pistes_Ouaga'
            });
var format_Route_nationale_18 = new ol.format.GeoJSON();
var features_Route_nationale_18 = format_Route_nationale_18.readFeatures(json_Route_nationale_18, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Route_nationale_18 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Route_nationale_18.addFeatures(features_Route_nationale_18);
var lyr_Route_nationale_18 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Route_nationale_18, 
                style: style_Route_nationale_18,
                popuplayertitle: 'Route_nationale',
                interactive: true,
                title: '<img src="styles/legend/Route_nationale_18.png" /> Route_nationale'
            });

lyr_GoogleSatellite_0.setVisible(true);lyr_OpenStreetMap_1.setVisible(true);lyr_Vectoris_2.setVisible(true);lyr_Sols_Ouaga_3.setVisible(true);lyr_Sect_pop_couronne_Ouaga_4.setVisible(true);lyr_Plan_deau_Ouaga_5.setVisible(true);lyr_Bangr_weogo_6.setVisible(true);lyr_Ecoles_Ouaga_bon_7.setVisible(true);lyr_CSPS_Ouaga_8.setVisible(true);lyr_CCT_IR_2026_9.setVisible(true);lyr_CCT_SORY_2010_10.setVisible(true);lyr_CCT_JAG_1987_11.setVisible(true);lyr_Depot_sauvage_2026_12.setVisible(true);lyr_Depot_sauvage_2010_13.setVisible(true);lyr_Depot_sauvage_1987_14.setVisible(true);lyr_Pop_secteur_Ouaga_15.setVisible(true);lyr_Limites_communes_voisines_16.setVisible(true);lyr_Pistes_Ouaga_17.setVisible(true);lyr_Route_nationale_18.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_OpenStreetMap_1,lyr_Vectoris_2,lyr_Sols_Ouaga_3,lyr_Sect_pop_couronne_Ouaga_4,lyr_Plan_deau_Ouaga_5,lyr_Bangr_weogo_6,lyr_Ecoles_Ouaga_bon_7,lyr_CSPS_Ouaga_8,lyr_CCT_IR_2026_9,lyr_CCT_SORY_2010_10,lyr_CCT_JAG_1987_11,lyr_Depot_sauvage_2026_12,lyr_Depot_sauvage_2010_13,lyr_Depot_sauvage_1987_14,lyr_Pop_secteur_Ouaga_15,lyr_Limites_communes_voisines_16,lyr_Pistes_Ouaga_17,lyr_Route_nationale_18];
lyr_Vectoris_2.set('fieldAliases', {'fid': 'fid', 'DN': 'DN', });
lyr_Sols_Ouaga_3.set('fieldAliases', {'AREA': 'AREA', 'PERIMETER': 'PERIMETER', 'BODENKLASS': 'BODENKLASS', 'SOLTYP': 'SOLTYP', 'GROUPE': 'GROUPE', 'SOUS_GROUP': 'SOUS_GROUP', 'MATéRIAU': 'MATéRIAU', 'ASSOC_': 'ASSOC_', 'CLASSE_': 'CLASSE_', 'SOUS_CLASS': 'SOUS_CLASS', 'SUP_HA': 'SUP_HA', 'valeur_P': 'valeur_P', 'Texture': 'Texture', 'CPCS': 'CPCS', 'Qualité': 'Qualité', });
lyr_Sect_pop_couronne_Ouaga_4.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NUM_ARROND': 'NUM_ARROND', 'NUM_SECTEU': 'NUM_SECTEU', 'AREA': 'AREA', 'PERIMETER': 'PERIMETER', 'Secteur': 'Secteur', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'COBJECTID': 'COBJECTID', 'CID': 'CID', 'CAREA': 'CAREA', 'CPERIMETER': 'CPERIMETER', 'CNUM_SECTE': 'CNUM_SECTE', 'CSecteur': 'CSecteur', 'CNOM_ARRON': 'CNOM_ARRON', 'CACRES': 'CACRES', 'CShape_Len': 'CShape_Len', 'CShape_Are': 'CShape_Are', 'CPop_total': 'CPop_total', 'CHome': 'CHome', 'CFeme': 'CFeme', 'CPrtg_Femm': 'CPrtg_Femm', 'CSup_secte': 'CSup_secte', 'CDensite': 'CDensite', 'Czone d_et': 'Czone d_et', 'Csuperfici': 'Csuperfici', 'CProportio': 'CProportio', 'Cnmbr_mena': 'Cnmbr_mena', 'Couronne': 'Couronne', });
lyr_Plan_deau_Ouaga_5.set('fieldAliases', {'osm_id': 'osm_id', 'osm_way_id': 'osm_way_id', 'name': 'name', 'type': 'type', 'aeroway': 'aeroway', 'amenity': 'amenity', 'admin_leve': 'admin_leve', 'barrier': 'barrier', 'boundary': 'boundary', 'building': 'building', 'craft': 'craft', 'geological': 'geological', 'historic': 'historic', 'land_area': 'land_area', 'landuse': 'landuse', 'leisure': 'leisure', 'man_made': 'man_made', 'military': 'military', 'natural': 'natural', 'office': 'office', 'place': 'place', 'shop': 'shop', 'sport': 'sport', 'tourism': 'tourism', 'other_tags': 'other_tags', });
lyr_Bangr_weogo_6.set('fieldAliases', {'id': 'id', });
lyr_Ecoles_Ouaga_bon_7.set('fieldAliases', {'name': 'name', 'amenity': 'amenity', });
lyr_CSPS_Ouaga_8.set('fieldAliases', {'osm_id': 'osm_id', 'osm_type': 'osm_type', 'completene': 'completene', 'amenity': 'amenity', 'healthcare': 'healthcare', 'name': 'name', 'operator': 'operator', 'source': 'source', 'speciality': 'speciality', 'operator_t': 'operator_t', 'operationa': 'operationa', 'opening_ho': 'opening_ho', 'beds': 'beds', 'staff_doct': 'staff_doct', 'staff_nurs': 'staff_nurs', 'health_ame': 'health_ame', 'dispensing': 'dispensing', 'wheelchair': 'wheelchair', 'emergency': 'emergency', 'insurance': 'insurance', 'water_sour': 'water_sour', 'electricit': 'electricit', 'is_in_heal': 'is_in_heal', 'is_in_he_1': 'is_in_he_1', 'url': 'url', 'addr_house': 'addr_house', 'addr_stree': 'addr_stree', 'addr_postc': 'addr_postc', 'addr_city': 'addr_city', 'changeset_': 'changeset_', 'changese_1': 'changese_1', 'changese_2': 'changese_2', 'uuid': 'uuid', });
lyr_CCT_IR_2026_9.set('fieldAliases', {'start': 'start', 'end': 'end', 'start-geop': 'start-geop', '_start-geo': '_start-geo', '_start-g_1': '_start-g_1', '_start-g_2': '_start-g_2', '_start-g_3': '_start-g_3', 'today': 'today', 'Date de l\'': 'Date de l\'', 'Nom du CCT': 'Nom du CCT', 'Numero du': 'Numero du', 'Coordonné': 'Coordonné', '_Coordonn�': '_Coordonn�', '_Coordon_1': '_Coordon_1', '_Coordon_2': '_Coordon_2', '_Coordon_3': '_Coordon_3', 'Nom et pr�': 'Nom et pr�', 'Quel est l': 'Quel est l', 'Quel est v': 'Quel est v', 'Quel est_1': 'Quel est_1', 'Quel est_2': 'Quel est_2', 'Depuis com': 'Depuis com', ' Dans ce C': ' Dans ce C', 'Qui apport': 'Qui apport', 'Qui appo_1': 'Qui appo_1', 'Qui appo_2': 'Qui appo_2', 'Qui appo_3': 'Qui appo_3', 'Qui appo_4': 'Qui appo_4', 'Qui appo_5': 'Qui appo_5', 'Quelle est': 'Quelle est', 'Quelle qua': 'Quelle qua', 'Quel types': 'Quel types', 'Combien de': 'Combien de', 'qui sont m': 'qui sont m', 'combien d\'': 'combien d\'', 'Qui sont c': 'Qui sont c', 'Une fois l': 'Une fois l', 'Une fois_1': 'Une fois_1', 'Une fois_2': 'Une fois_2', 'Une fois_3': 'Une fois_3', 'Une fois_4': 'Une fois_4', 'Si les dé': 'Si les dé', 'Si les d_1': 'Si les d_1', 'Quel typ_1': 'Quel typ_1', 'Quel est_3': 'Quel est_3', 'Comment le': 'Comment le', 'Comment _1': 'Comment _1', 'Comment _2': 'Comment _2', 'Comment _3': 'Comment _3', 'Comment _4': 'Comment _4', 'Ce site co': 'Ce site co', 'De quel qu': 'De quel qu', 'Existe t i': 'Existe t i', 'Accepterie': 'Accepterie', 'Si oui nou': 'Si oui nou', 'photograph': 'photograph', 'photogra_1': 'photogra_1', '_id': '_id', '_uuid': '_uuid', '_submissio': '_submissio', '_validatio': '_validatio', '_status': '_status', '_submitted': '_submitted', '__version_': '__version_', 'meta/rootU': 'meta/rootU', '_index': '_index', 'ETAT': 'ETAT', });
lyr_CCT_SORY_2010_10.set('fieldAliases', {'id': 'id', });
lyr_CCT_JAG_1987_11.set('fieldAliases', {'id': 'id', });
lyr_Depot_sauvage_2026_12.set('fieldAliases', {'id_site': 'id_site', 'arrondisse': 'arrondisse', 'site': 'site', 'Y_dms': 'Y_dms', 'X_dms': 'X_dms', 'quantite_d': 'quantite_d', 'moyens_log': 'moyens_log', 'gasoil_lit': 'gasoil_lit', 'delai_exec': 'delai_exec', 'latitude_d': 'latitude_d', 'longitude_': 'longitude_', 'Somme': 'Somme', 'Percent': 'Percent', });
lyr_Depot_sauvage_2010_13.set('fieldAliases', {'id': 'id', 'Types': 'Types', });
lyr_Depot_sauvage_1987_14.set('fieldAliases', {'id': 'id', });
lyr_Pop_secteur_Ouaga_15.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NUM_ARROND': 'NUM_ARROND', 'NUM_SECTEU': 'NUM_SECTEU', 'AREA': 'AREA', 'PERIMETER': 'PERIMETER', 'Secteur': 'Secteur', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'COBJECTID': 'COBJECTID', 'CID': 'CID', 'CAREA': 'CAREA', 'CPERIMETER': 'CPERIMETER', 'CNUM_SECTE': 'CNUM_SECTE', 'CSecteur': 'CSecteur', 'CNOM_ARRON': 'CNOM_ARRON', 'CACRES': 'CACRES', 'CShape_Len': 'CShape_Len', 'CShape_Are': 'CShape_Are', 'CPop_total': 'CPop_total', 'CHome': 'CHome', 'CFeme': 'CFeme', 'CPrtg_Femm': 'CPrtg_Femm', 'CSup_secte': 'CSup_secte', 'CDensite': 'CDensite', 'Czone d_et': 'Czone d_et', 'Csuperfici': 'Csuperfici', 'CProportio': 'CProportio', 'Cnmbr_mena': 'Cnmbr_mena', });
lyr_Limites_communes_voisines_16.set('fieldAliases', {'adm3_name1': 'adm3_name1', });
lyr_Pistes_Ouaga_17.set('fieldAliases', {'FNODE_': 'FNODE_', 'TNODE_': 'TNODE_', 'LENGTH': 'LENGTH', 'CEXP': 'CEXP', 'RGEO': 'RGEO', 'CODE': 'CODE', 'TYPE': 'TYPE', 'CLASSE': 'CLASSE', });
lyr_Route_nationale_18.set('fieldAliases', {'Nom': 'Nom', 'Cl_admin': 'Cl_admin', 'Revetement': 'Revetement', 'Niveau': 'Niveau', 'Praticab': 'Praticab', 'Nb_chausse': 'Nb_chausse', 'SHAPE_Leng': 'SHAPE_Leng', });
lyr_Vectoris_2.set('fieldImages', {'fid': 'TextEdit', 'DN': 'Range', });
lyr_Sols_Ouaga_3.set('fieldImages', {'AREA': 'TextEdit', 'PERIMETER': 'TextEdit', 'BODENKLASS': 'TextEdit', 'SOLTYP': 'Range', 'GROUPE': 'TextEdit', 'SOUS_GROUP': 'TextEdit', 'MATéRIAU': 'TextEdit', 'ASSOC_': 'TextEdit', 'CLASSE_': 'TextEdit', 'SOUS_CLASS': 'TextEdit', 'SUP_HA': 'TextEdit', 'valeur_P': 'Range', 'Texture': 'Range', 'CPCS': 'TextEdit', 'Qualité': 'TextEdit', });
lyr_Sect_pop_couronne_Ouaga_4.set('fieldImages', {'OBJECTID': 'TextEdit', 'NUM_ARROND': 'Range', 'NUM_SECTEU': 'TextEdit', 'AREA': 'TextEdit', 'PERIMETER': 'TextEdit', 'Secteur': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', 'COBJECTID': 'Range', 'CID': 'Range', 'CAREA': 'TextEdit', 'CPERIMETER': 'TextEdit', 'CNUM_SECTE': 'TextEdit', 'CSecteur': 'TextEdit', 'CNOM_ARRON': 'TextEdit', 'CACRES': 'TextEdit', 'CShape_Len': 'TextEdit', 'CShape_Are': 'TextEdit', 'CPop_total': 'Range', 'CHome': 'Range', 'CFeme': 'Range', 'CPrtg_Femm': 'TextEdit', 'CSup_secte': 'TextEdit', 'CDensite': 'TextEdit', 'Czone d_et': 'TextEdit', 'Csuperfici': 'TextEdit', 'CProportio': 'TextEdit', 'Cnmbr_mena': 'TextEdit', 'Couronne': 'TextEdit', });
lyr_Plan_deau_Ouaga_5.set('fieldImages', {'osm_id': 'TextEdit', 'osm_way_id': 'TextEdit', 'name': 'TextEdit', 'type': 'TextEdit', 'aeroway': 'TextEdit', 'amenity': 'TextEdit', 'admin_leve': 'TextEdit', 'barrier': 'TextEdit', 'boundary': 'TextEdit', 'building': 'TextEdit', 'craft': 'TextEdit', 'geological': 'TextEdit', 'historic': 'TextEdit', 'land_area': 'TextEdit', 'landuse': 'TextEdit', 'leisure': 'TextEdit', 'man_made': 'TextEdit', 'military': 'TextEdit', 'natural': 'TextEdit', 'office': 'TextEdit', 'place': 'TextEdit', 'shop': 'TextEdit', 'sport': 'TextEdit', 'tourism': 'TextEdit', 'other_tags': 'TextEdit', });
lyr_Bangr_weogo_6.set('fieldImages', {'id': 'TextEdit', });
lyr_Ecoles_Ouaga_bon_7.set('fieldImages', {'name': 'TextEdit', 'amenity': 'TextEdit', });
lyr_CSPS_Ouaga_8.set('fieldImages', {'osm_id': 'TextEdit', 'osm_type': 'TextEdit', 'completene': 'TextEdit', 'amenity': 'TextEdit', 'healthcare': 'TextEdit', 'name': 'TextEdit', 'operator': 'TextEdit', 'source': 'TextEdit', 'speciality': 'TextEdit', 'operator_t': 'TextEdit', 'operationa': 'TextEdit', 'opening_ho': 'TextEdit', 'beds': 'TextEdit', 'staff_doct': 'TextEdit', 'staff_nurs': 'TextEdit', 'health_ame': 'TextEdit', 'dispensing': 'TextEdit', 'wheelchair': 'TextEdit', 'emergency': 'TextEdit', 'insurance': 'TextEdit', 'water_sour': 'TextEdit', 'electricit': 'TextEdit', 'is_in_heal': 'TextEdit', 'is_in_he_1': 'TextEdit', 'url': 'TextEdit', 'addr_house': 'TextEdit', 'addr_stree': 'TextEdit', 'addr_postc': 'TextEdit', 'addr_city': 'TextEdit', 'changeset_': 'TextEdit', 'changese_1': 'TextEdit', 'changese_2': 'DateTime', 'uuid': 'TextEdit', });
lyr_CCT_IR_2026_9.set('fieldImages', {'start': 'TextEdit', 'end': 'TextEdit', 'start-geop': 'TextEdit', '_start-geo': 'TextEdit', '_start-g_1': 'TextEdit', '_start-g_2': 'TextEdit', '_start-g_3': 'TextEdit', 'today': 'TextEdit', 'Date de l\'': 'TextEdit', 'Nom du CCT': 'TextEdit', 'Numero du': 'TextEdit', 'Coordonné': 'TextEdit', '_Coordonn�': 'TextEdit', '_Coordon_1': 'TextEdit', '_Coordon_2': 'TextEdit', '_Coordon_3': 'TextEdit', 'Nom et pr�': 'TextEdit', 'Quel est l': 'TextEdit', 'Quel est v': 'TextEdit', 'Quel est_1': 'TextEdit', 'Quel est_2': 'TextEdit', 'Depuis com': 'TextEdit', ' Dans ce C': 'TextEdit', 'Qui apport': 'TextEdit', 'Qui appo_1': 'TextEdit', 'Qui appo_2': 'TextEdit', 'Qui appo_3': 'TextEdit', 'Qui appo_4': 'TextEdit', 'Qui appo_5': 'TextEdit', 'Quelle est': 'TextEdit', 'Quelle qua': 'TextEdit', 'Quel types': 'TextEdit', 'Combien de': 'TextEdit', 'qui sont m': 'TextEdit', 'combien d\'': 'TextEdit', 'Qui sont c': 'TextEdit', 'Une fois l': 'TextEdit', 'Une fois_1': 'TextEdit', 'Une fois_2': 'TextEdit', 'Une fois_3': 'TextEdit', 'Une fois_4': 'TextEdit', 'Si les dé': 'TextEdit', 'Si les d_1': 'TextEdit', 'Quel typ_1': 'TextEdit', 'Quel est_3': 'TextEdit', 'Comment le': 'TextEdit', 'Comment _1': 'TextEdit', 'Comment _2': 'TextEdit', 'Comment _3': 'TextEdit', 'Comment _4': 'TextEdit', 'Ce site co': 'TextEdit', 'De quel qu': 'TextEdit', 'Existe t i': 'TextEdit', 'Accepterie': 'TextEdit', 'Si oui nou': 'TextEdit', 'photograph': 'TextEdit', 'photogra_1': 'TextEdit', '_id': 'TextEdit', '_uuid': 'TextEdit', '_submissio': 'TextEdit', '_validatio': 'TextEdit', '_status': 'TextEdit', '_submitted': 'TextEdit', '__version_': 'TextEdit', 'meta/rootU': 'TextEdit', '_index': 'TextEdit', 'ETAT': 'TextEdit', });
lyr_CCT_SORY_2010_10.set('fieldImages', {'id': 'TextEdit', });
lyr_CCT_JAG_1987_11.set('fieldImages', {'id': 'TextEdit', });
lyr_Depot_sauvage_2026_12.set('fieldImages', {'id_site': 'TextEdit', 'arrondisse': 'TextEdit', 'site': 'TextEdit', 'Y_dms': 'TextEdit', 'X_dms': 'TextEdit', 'quantite_d': 'TextEdit', 'moyens_log': 'TextEdit', 'gasoil_lit': 'TextEdit', 'delai_exec': 'TextEdit', 'latitude_d': 'TextEdit', 'longitude_': 'TextEdit', 'Somme': 'TextEdit', 'Percent': 'TextEdit', });
lyr_Depot_sauvage_2010_13.set('fieldImages', {'id': 'TextEdit', 'Types': 'TextEdit', });
lyr_Depot_sauvage_1987_14.set('fieldImages', {'id': 'TextEdit', });
lyr_Pop_secteur_Ouaga_15.set('fieldImages', {'OBJECTID': 'TextEdit', 'NUM_ARROND': 'Range', 'NUM_SECTEU': 'TextEdit', 'AREA': 'TextEdit', 'PERIMETER': 'TextEdit', 'Secteur': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', 'COBJECTID': 'Range', 'CID': 'Range', 'CAREA': 'TextEdit', 'CPERIMETER': 'TextEdit', 'CNUM_SECTE': 'TextEdit', 'CSecteur': 'TextEdit', 'CNOM_ARRON': 'TextEdit', 'CACRES': 'TextEdit', 'CShape_Len': 'TextEdit', 'CShape_Are': 'TextEdit', 'CPop_total': 'Range', 'CHome': 'Range', 'CFeme': 'Range', 'CPrtg_Femm': 'TextEdit', 'CSup_secte': 'TextEdit', 'CDensite': 'TextEdit', 'Czone d_et': 'TextEdit', 'Csuperfici': 'TextEdit', 'CProportio': 'TextEdit', 'Cnmbr_mena': 'TextEdit', });
lyr_Limites_communes_voisines_16.set('fieldImages', {'adm3_name1': 'TextEdit', });
lyr_Pistes_Ouaga_17.set('fieldImages', {'FNODE_': 'TextEdit', 'TNODE_': 'TextEdit', 'LENGTH': 'TextEdit', 'CEXP': 'TextEdit', 'RGEO': 'Range', 'CODE': 'Range', 'TYPE': 'TextEdit', 'CLASSE': 'TextEdit', });
lyr_Route_nationale_18.set('fieldImages', {'Nom': 'TextEdit', 'Cl_admin': 'TextEdit', 'Revetement': 'Range', 'Niveau': 'Range', 'Praticab': 'TextEdit', 'Nb_chausse': 'Range', 'SHAPE_Leng': 'TextEdit', });
lyr_Vectoris_2.set('fieldLabels', {'fid': 'inline label - always visible', 'DN': 'inline label - always visible', });
lyr_Sols_Ouaga_3.set('fieldLabels', {'AREA': 'no label', 'PERIMETER': 'no label', 'BODENKLASS': 'no label', 'SOLTYP': 'inline label - always visible', 'GROUPE': 'no label', 'SOUS_GROUP': 'no label', 'MATéRIAU': 'no label', 'ASSOC_': 'no label', 'CLASSE_': 'inline label - always visible', 'SOUS_CLASS': 'no label', 'SUP_HA': 'no label', 'valeur_P': 'no label', 'Texture': 'no label', 'CPCS': 'no label', 'Qualité': 'no label', });
lyr_Sect_pop_couronne_Ouaga_4.set('fieldLabels', {'OBJECTID': 'no label', 'NUM_ARROND': 'no label', 'NUM_SECTEU': 'inline label - always visible', 'AREA': 'no label', 'PERIMETER': 'inline label - always visible', 'Secteur': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', 'COBJECTID': 'no label', 'CID': 'no label', 'CAREA': 'no label', 'CPERIMETER': 'no label', 'CNUM_SECTE': 'no label', 'CSecteur': 'no label', 'CNOM_ARRON': 'no label', 'CACRES': 'no label', 'CShape_Len': 'no label', 'CShape_Are': 'no label', 'CPop_total': 'inline label - always visible', 'CHome': 'no label', 'CFeme': 'no label', 'CPrtg_Femm': 'no label', 'CSup_secte': 'inline label - always visible', 'CDensite': 'inline label - always visible', 'Czone d_et': 'no label', 'Csuperfici': 'no label', 'CProportio': 'no label', 'Cnmbr_mena': 'no label', 'Couronne': 'no label', });
lyr_Plan_deau_Ouaga_5.set('fieldLabels', {'osm_id': 'inline label - always visible', 'osm_way_id': 'no label', 'name': 'inline label - always visible', 'type': 'no label', 'aeroway': 'no label', 'amenity': 'inline label - always visible', 'admin_leve': 'no label', 'barrier': 'no label', 'boundary': 'no label', 'building': 'no label', 'craft': 'no label', 'geological': 'no label', 'historic': 'no label', 'land_area': 'no label', 'landuse': 'no label', 'leisure': 'no label', 'man_made': 'no label', 'military': 'no label', 'natural': 'no label', 'office': 'no label', 'place': 'no label', 'shop': 'no label', 'sport': 'no label', 'tourism': 'no label', 'other_tags': 'no label', });
lyr_Bangr_weogo_6.set('fieldLabels', {'id': 'inline label - always visible', });
lyr_Ecoles_Ouaga_bon_7.set('fieldLabels', {'name': 'inline label - always visible', 'amenity': 'inline label - always visible', });
lyr_CSPS_Ouaga_8.set('fieldLabels', {'osm_id': 'no label', 'osm_type': 'no label', 'completene': 'no label', 'amenity': 'inline label - always visible', 'healthcare': 'no label', 'name': 'no label', 'operator': 'no label', 'source': 'no label', 'speciality': 'no label', 'operator_t': 'no label', 'operationa': 'no label', 'opening_ho': 'no label', 'beds': 'no label', 'staff_doct': 'no label', 'staff_nurs': 'no label', 'health_ame': 'no label', 'dispensing': 'no label', 'wheelchair': 'no label', 'emergency': 'no label', 'insurance': 'no label', 'water_sour': 'no label', 'electricit': 'no label', 'is_in_heal': 'no label', 'is_in_he_1': 'no label', 'url': 'no label', 'addr_house': 'no label', 'addr_stree': 'no label', 'addr_postc': 'no label', 'addr_city': 'no label', 'changeset_': 'no label', 'changese_1': 'no label', 'changese_2': 'no label', 'uuid': 'no label', });
lyr_CCT_IR_2026_9.set('fieldLabels', {'start': 'no label', 'end': 'no label', 'start-geop': 'no label', '_start-geo': 'no label', '_start-g_1': 'no label', '_start-g_2': 'no label', '_start-g_3': 'no label', 'today': 'no label', 'Date de l\'': 'no label', 'Nom du CCT': 'inline label - always visible', 'Numero du': 'inline label - always visible', 'Coordonné': 'no label', '_Coordonn�': 'no label', '_Coordon_1': 'no label', '_Coordon_2': 'no label', '_Coordon_3': 'no label', 'Nom et pr�': 'no label', 'Quel est l': 'no label', 'Quel est v': 'no label', 'Quel est_1': 'no label', 'Quel est_2': 'no label', 'Depuis com': 'no label', ' Dans ce C': 'no label', 'Qui apport': 'no label', 'Qui appo_1': 'no label', 'Qui appo_2': 'no label', 'Qui appo_3': 'no label', 'Qui appo_4': 'no label', 'Qui appo_5': 'no label', 'Quelle est': 'no label', 'Quelle qua': 'no label', 'Quel types': 'no label', 'Combien de': 'no label', 'qui sont m': 'no label', 'combien d\'': 'no label', 'Qui sont c': 'no label', 'Une fois l': 'no label', 'Une fois_1': 'no label', 'Une fois_2': 'no label', 'Une fois_3': 'no label', 'Une fois_4': 'no label', 'Si les dé': 'no label', 'Si les d_1': 'no label', 'Quel typ_1': 'no label', 'Quel est_3': 'no label', 'Comment le': 'no label', 'Comment _1': 'no label', 'Comment _2': 'no label', 'Comment _3': 'no label', 'Comment _4': 'no label', 'Ce site co': 'no label', 'De quel qu': 'no label', 'Existe t i': 'no label', 'Accepterie': 'no label', 'Si oui nou': 'no label', 'photograph': 'no label', 'photogra_1': 'no label', '_id': 'no label', '_uuid': 'no label', '_submissio': 'no label', '_validatio': 'no label', '_status': 'no label', '_submitted': 'no label', '__version_': 'no label', 'meta/rootU': 'no label', '_index': 'no label', 'ETAT': 'no label', });
lyr_CCT_SORY_2010_10.set('fieldLabels', {'id': 'inline label - always visible', });
lyr_CCT_JAG_1987_11.set('fieldLabels', {'id': 'inline label - always visible', });
lyr_Depot_sauvage_2026_12.set('fieldLabels', {'id_site': 'inline label - always visible', 'arrondisse': 'inline label - always visible', 'site': 'no label', 'Y_dms': 'no label', 'X_dms': 'no label', 'quantite_d': 'inline label - always visible', 'moyens_log': 'no label', 'gasoil_lit': 'no label', 'delai_exec': 'no label', 'latitude_d': 'no label', 'longitude_': 'no label', 'Somme': 'no label', 'Percent': 'no label', });
lyr_Depot_sauvage_2010_13.set('fieldLabels', {'id': 'inline label - always visible', 'Types': 'inline label - always visible', });
lyr_Depot_sauvage_1987_14.set('fieldLabels', {'id': 'inline label - always visible', });
lyr_Pop_secteur_Ouaga_15.set('fieldLabels', {'OBJECTID': 'no label', 'NUM_ARROND': 'no label', 'NUM_SECTEU': 'inline label - always visible', 'AREA': 'no label', 'PERIMETER': 'no label', 'Secteur': 'inline label - always visible', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', 'COBJECTID': 'no label', 'CID': 'no label', 'CAREA': 'no label', 'CPERIMETER': 'no label', 'CNUM_SECTE': 'no label', 'CSecteur': 'no label', 'CNOM_ARRON': 'no label', 'CACRES': 'no label', 'CShape_Len': 'no label', 'CShape_Are': 'no label', 'CPop_total': 'inline label - always visible', 'CHome': 'no label', 'CFeme': 'no label', 'CPrtg_Femm': 'no label', 'CSup_secte': 'no label', 'CDensite': 'inline label - always visible', 'Czone d_et': 'no label', 'Csuperfici': 'no label', 'CProportio': 'no label', 'Cnmbr_mena': 'no label', });
lyr_Limites_communes_voisines_16.set('fieldLabels', {'adm3_name1': 'inline label - always visible', });
lyr_Pistes_Ouaga_17.set('fieldLabels', {'FNODE_': 'no label', 'TNODE_': 'no label', 'LENGTH': 'no label', 'CEXP': 'no label', 'RGEO': 'no label', 'CODE': 'no label', 'TYPE': 'inline label - always visible', 'CLASSE': 'inline label - always visible', });
lyr_Route_nationale_18.set('fieldLabels', {'Nom': 'inline label - always visible', 'Cl_admin': 'no label', 'Revetement': 'no label', 'Niveau': 'inline label - always visible', 'Praticab': 'no label', 'Nb_chausse': 'no label', 'SHAPE_Leng': 'no label', });
lyr_Route_nationale_18.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});