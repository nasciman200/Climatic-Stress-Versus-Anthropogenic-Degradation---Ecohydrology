// =========================================================================
//    SCRIPT PARA MAPA DE TRANSIÇÃO (LUC) MapBiomas Coleção 10
// LEGENDA DE SAÍDA:
// 11 = Natural -> Natural (Natural Estável)
// 12 = Natural -> Antrópico (Antropização/Conversão)
// 21 = Antrópico -> Natural (Restauração/Regeneração)
// 22 = Antrópico -> Antrópico (Antrópico Estável)
// =========================================================================

// 1. Carregar assets
// -------------------------------------------------------------------------
var mapbiomas = ee.Image('projects/mapbiomas-public/assets/brazil/lulc/collection10/mapbiomas_brazil_collection10_integration_v2');
var caatinga = ee.FeatureCollection('projects/ee-my-lucas-nascimento/assets/Biome_Caatinga');

// 2. Preparar dados
var mapbiomas_2004 = mapbiomas.select('classification_2004');
var mapbiomas_2024 = mapbiomas.select('classification_2024');

// 3. Definir a lógica da reclassificação (Natural = 1, Antrópico = 2)
// IDs das classes que são 'Uso Natural' 
var natural_ids = [
  3, 4, 5, 6, 49, // Floresta
  11, 12, 32, 29, 50, // Herbácea e Arbustiva
  23, // Área não Vegetada (Natural)
  33  // Corpo D'água (Natural)
];

// IDs das classes que são 'Uso Antrópico'
var antropico_ids = [
  // Agropecuária
  15, 18, 19, 39, 20, 40, 62, 41, 36, 46, 47, 35, 48, 9, 21,
  // Área não Vegetada (Antrópica)
  24, 30, 75, 25,
  // Corpo D'água (Antrópico)
  31  
];

// Prepara as listas para a função remap
var from_ids = natural_ids.concat(antropico_ids);
var to_ids_natural = ee.List.repeat(1, natural_ids.length);
var to_ids_antropico = ee.List.repeat(2, antropico_ids.length);
var to_ids = to_ids_natural.cat(to_ids_antropico);

// 4. Executar a reclassificação para AMBOS os anos
// -------------------------------------------------------------------------
var reclassified_2004 = mapbiomas_2004.remap(from_ids, to_ids);
var reclassified_2024 = mapbiomas_2024.remap(from_ids, to_ids);

// 5. Criar o Mapa de Transição (LUC)
// (Valor 2004 * 10) + Valor 2024
var mapa_transicao = reclassified_2004.multiply(10).add(reclassified_2024);
var mapa_transicao_caatinga = mapa_transicao.clip(caatinga);

// 6. Visualizar o resultado
// -------------------------------------------------------------------------
var visParams = {
  min: 11,
  max: 22,
  palette: [
    '#006400', // 11: Natural Estável (Verde escuro)
    '#FF0000', // 12: Antropização (Vermelho)
    '#00FF00', // 21: Restauração (Verde claro)
    '#FFA500'  // 22: Antrópico Estável (Laranja/Amarelo)
  ] 
};
Map.centerObject(caatinga, 6);
Map.addLayer(mapa_transicao_caatinga, visParams, 'Mapa de Transição 2004-2024');

// 7. Exportar o resultado 
// -------------------------------------------------------------------------

var image_to_export = mapa_transicao_caatinga
  .unmask(-9999) // Define um valor nodata
  .set('nodata', -9999); 

Export.image.toDrive({
  image: image_to_export.rename('transicao_natural_antropico_2004_2024'),
  description: 'MapBiomas_Transicao_2004_2024_NatAntrop',
  folder: 'Example', 
  scale: 500, 
  region: caatinga.geometry(), 
  maxPixels: 1e13,
  crs: 'EPSG:4326' 
});
