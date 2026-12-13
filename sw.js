/* ============================================================
   O SERVIÇO QUE GUARDA O APP
   O aluno abre isto no celular dele, muitas vezes sem dados. Guardada
   a casca aqui — a página, as fontes, os ícones e as narrações —, o
   app abre sem rede nenhuma.

   A CHAVE DO CACHE LEVA A VERSÃO. Trocando a versão, o nome muda, o
   cache velho é apagado na ativação e o novo se enche do zero: é
   assim que uma atualização chega a um aparelho já instalado.

   AS NARRAÇÕES ENTRAM AQUI. Cada áudio novo que a aula ganhar deve
   ser acrescentado à lista, e a VERSÃO subida — senão o aparelho
   continua a servir a casca velha, sem ele.
   ============================================================ */
/* a versão vem da página, no endereço com que ela regista este serviço
   (sw.js?v=…): assim há uma versão só, e subi-la na página basta */
const VERSAO = new URL(self.location).searchParams.get('v') || 'dev';
const CACHE  = 'tabela-periodica-aluno-' + VERSAO;

const CASCA = [
  './',
  './index.html',
  './tabela-periodica.html',
  './legendas.js',
  './amazonia_v2.svg',
  './manifest.webmanifest',
  './icones/app-32.png?v=4',
  './icones/app-180.png?v=4',
  './icones/app-192.png?v=4',
  './icones/app-512.png?v=4',
  './icones/app-1024.png?v=4',
  './icones/app-maskable-192.png?v=4',
  './icones/app-maskable-512.png?v=4',
  './Imagens/amauri_jr.jpg',
  './Audios/audio_tabela_0_v2.mp3',
  './Audios/audio_tabela_1.mp3',
  './Audios/audio_tabela_1.1.mp3',
  './Audios/audio_tabela_1.2_v2.mp3',
  /* as variantes amazônicas da 1.2, uma por elemento (urlDa12) */
  './Audios/1.2_Al_v2.mp3', './Audios/1.2_Fe_v2.mp3', './Audios/1.2_Cu_v2.mp3', './Audios/1.2_Mn_v2.mp3',
  './Audios/1.2_Ni_v2.mp3', './Audios/1.2_Au_v2.mp3', './Audios/1.2_Hg_v2.mp3', './Audios/1.2_Sn_v2.mp3',
  './Audios/1.2_Nb_v2.mp3', './Audios/1.2_K_v2.mp3',  './Audios/1.2_Na_v2.mp3', './Audios/1.2_Cl_v2.mp3',
  './Audios/audio_tabela_1.3A_v2.mp3',
  './Audios/audio_tabela_1.3B_v2.mp3',
  './Audios/vfx/funfare.mp3',
  './Audios/vfx/applause.mp3',
  './Audios/vfx/exato!.mp3',
  './Audios/vfx/error.mp3',
  './Audios/vfx/perfeito.mp3',
  './Audios/vfx/eesseaqui.mp3',
  './Audios/vfx/sómaisesse.mp3',
  './Audios/vfx/Calmanaproximaacerta.mp3',
  './Audios/vfx/statistics.mp3',
  './Audios/vfx/muitobem.mp3',
  './Audios/vfx/issomesmo!.mp3',
  './Audios/vfx/excelente.mp3',
  './Audios/vfx/próximo.mp3',
  './Audios/vfx/flip.mp3',
  './Audios/audio_tabela_3.7B_v2.mp3',
  './Audios/vfx/agoraesse.mp3',
  './Audios/vfx/electron_jumping.mp3',
  './Audios/vfx/maisessa.mp3',
  './Audios/vfx/maisesse.mp3',
  './Audios/vfx/proxima.mp3',
  './Audios/vfx/rupture.mp3',
  './Audios/vfx/somaisuma.mp3',
  './Audios/vfx/yes.mp3',
  './Audios/vfx/calmavaidenovo.mp3',
  './Audios/vfx/pera.mp3',
  './Audios/audio_tabela_1.4.mp3',
  './Audios/audio_tabela_1_jogo_memória.mp3',
  './Audios/audio_tabela_1_jogo_memória1_v3.mp3',
  './Audios/audio_tabela_1_jogo_memória_fim.mp3',
  './Audios/quiz2_erro_1A.mp3',
  './Audios/quiz2_erro_1B.mp3',
  './Audios/quiz2_erro_2A.mp3',
  './Audios/quiz2_erro_2B.mp3',
  './Audios/quiz2_erro_3A.mp3',
  './Audios/quiz2_erro_3B.mp3',
  './Audios/quiz2_erro_4A.mp3',
  './Audios/quiz2_erro_4B.mp3',
  './Audios/quiz2_erro_5A.mp3',
  './Audios/quiz2_erro_5B.mp3',
  './Audios/quiz2_erro_6A.mp3',
  './Audios/quiz2_erro_6B.mp3',
  './Audios/quiz2_erro_7A.mp3',
  './Audios/quiz2_erro_7B.mp3',
  './Audios/quiz2_erro_8A.mp3',
  './Audios/quiz2_erro_8B.mp3',
  './Audios/quiz2_erro_5B_H.mp3',
  './Audios/quiz2_refazer.mp3',
  './Audios/mem_H_v2.mp3',
  './Audios/mem_O_v2.mp3',
  './Audios/mem_C_v2.mp3',
  './Audios/mem_N_v2.mp3',
  './Audios/mem_Na_v2.mp3',
  './Audios/mem_Fe_v2.mp3',
  './Audios/mem_Cu_v2.mp3',
  './Audios/mem_Ag_v2.mp3',
  './Audios/mem_Au_v2.mp3',
  './Audios/mem_Zn_v2.mp3',
  /* o resumo interativo, depois do Quiz 2 */
  './Audios/resumo_1.mp3', './Audios/resumo_1.1_v2.mp3', './Audios/resumo_1.2_v2.mp3',
  './Audios/resumo_1.3_v2.mp3', './Audios/resumo_1.4_v2.mp3', './Audios/resumo_1.5_v2.mp3',
  './Audios/resumo_1.6_v2.mp3', './Audios/resumo_1.7_v2.mp3', './Audios/resumo_1.8_v2.mp3',
  './Audios/resumo_2.1_v2.mp3', './Audios/resumo_2.2_v2.mp3', './Audios/resumo_2.3_v2.mp3',
  './Audios/resumo_2.4_v2.mp3', './Audios/resumo_2.5_v2.mp3', './Audios/resumo_2.6_v2.mp3',
  './Audios/audio_tabela_2.5A1.mp3',
  './Audios/resumo_8.1.mp3', './Audios/resumo_8.2.mp3', './Audios/resumo_8.3.mp3', './Audios/resumo_8.4.mp3',
  './Audios/resumo_8.5.mp3', './Audios/resumo_8.6.mp3', './Audios/resumo_8.7.mp3', './Audios/resumo_8.8.mp3',
  './Audios/audio_tabela_2.mp3',
  './Audios/audio_tabela_2.1_v2.mp3',
  './Audios/audio_tabela_2.2.mp3',
  './Audios/audio_tabela_2.3_v3.mp3',
  './Audios/audio_tabela_2.4_v4.mp3',
  './Audios/audio_tabela_2.5.mp3',
  './Audios/audio_tabela_2.5A.mp3',
  './Audios/audio_tabela_2.5B.mp3',
  './Audios/audio_tabela_3.mp3',
  './Audios/audio_tabela_3.1.mp3',
  './Audios/audio_tabela_3.2.mp3',
  './Audios/audio_tabela_3.3_A.mp3',
  './Audios/audio_tabela_3.3_B.mp3',
  './Audios/audio_tabela_3.4_A.mp3',
  './Audios/audio_tabela_3.4_B.mp3',
  './Audios/audio_tabela_3.5_A.mp3',
  './Audios/audio_tabela_3.5_B.mp3',
  './Audios/quiz3_erro_1A.mp3',
  './Audios/quiz3_erro_1B.mp3',
  './Audios/quiz3_erro_2A.mp3',
  './Audios/quiz3_erro_2B.mp3',
  './Audios/quiz3_erro_3A.mp3',
  './Audios/quiz3_erro_3B.mp3',
  './Audios/quiz3_erro_4A.mp3',
  './Audios/quiz3_erro_4B.mp3',
  './Audios/quiz3_erro_5A.mp3',
  './Audios/quiz3_erro_5B.mp3',
  './Audios/quiz3_erro_6A.mp3',
  './Audios/quiz3_erro_6B.mp3',
  './Audios/audio_tabela_3.6_v2.mp3',
  './Audios/audio_tabela_3.7_v2.mp3',
  './Audios/audio_tabela_4.mp3',
  './Audios/audio_tabela_4A.mp3',
  './Audios/audio_tabela_4A_de_novo.mp3',
  './Audios/Audio_tabela_4Ax_v2.mp3',
  './Audios/audio_tabela_4A1.mp3',
  './Audios/audio_tabela_4A2.mp3',
  './Audios/audio_tabela_4A3.mp3',
  './Audios/audio_tabela_4A4_v2.mp3',
  './Audios/audio_tabela_4A5.mp3',
  './Audios/audio_tabela_4B.mp3', './Audios/audio_tabela_4B_de_novo.mp3',
  './Audios/audio_tabela_4B1_v2.mp3',
  './Audios/audio_tabela_4B2A.mp3',
  './Audios/audio_tabela_4B2B.mp3',
  './Audios/audio_tabela_4B2.1.mp3',
  './Audios/audio_tabela_4B3.mp3',
  './Audios/audio_tabela_4B4.mp3',
  './Audios/Audio_tabela_4A5metalfinal.mp3',
  './Audios/Audio_tabela_4B4ametalfinal.mp3',
  './Audios/Audio_tabela_4C4gasesnobresfinal.mp3',
  './Audios/audio_tabela_4C.mp3', './Audios/audio_tabela_4C_de_novo.mp3',
  './Audios/audio_tabela_4C2.mp3',
  './Audios/audio_tabela_4C3.mp3',
  './Audios/audio_tabela_4C4.mp3',
  './Audios/quiz1.mp3', './Audios/quiz4_cmd_1_metais.mp3', './Audios/quiz4_erro_1_metais.mp3', './Audios/quiz4_erro_1_ametais.mp3', './Audios/quiz4_erro_1_nobres.mp3', './Audios/quiz4_erro_2_hg_v2.mp3', './Audios/quiz4_erro_2_br_v2.mp3', './Audios/quiz4_erro_3.mp3', './Audios/quiz4_erro_4_metais.mp3', './Audios/quiz4_erro_4_ametais.mp3', './Audios/quiz4_erro_6.mp3', './Audios/quiz4_erro_7.mp3', './Audios/quiz4_erro_8.mp3', './Audios/quiz4_erro_9.mp3', './Audios/quiz4_erro_10_v2.mp3', './Audios/quiz4_cmd_1_ametais.mp3', './Audios/quiz4_cmd_1_nobres.mp3', './Audios/quiz4_cmd_2_hg.mp3', './Audios/quiz4_cmd_2_br.mp3', './Audios/quiz4_cmd_3.mp3', './Audios/quiz4_cmd_4.mp3', './Audios/quiz4_cmd_4_ametais.mp3', './Audios/quiz5_cmd_A1.mp3', './Audios/quiz5_cmd_A2.mp3', './Audios/quiz5_cmd_A3.mp3', './Audios/quiz5_cmd_A4.mp3', './Audios/quiz5_cmd_A5.mp3', './Audios/quiz5_cmd_A6.mp3', './Audios/quiz5_cmd_B1.mp3', './Audios/quiz5_cmd_B2.mp3', './Audios/quiz5_cmd_B3.mp3', './Audios/quiz5_cmd_B4.mp3', './Audios/quiz5_cmd_B5.mp3', './Audios/quiz5_cmd_B6.mp3', './Audios/quiz6_cmd_10.mp3', './Audios/quiz6_cmd_1A.mp3', './Audios/quiz6_cmd_1B.mp3', './Audios/quiz6_cmd_2.mp3', './Audios/quiz6_cmd_3A.mp3', './Audios/quiz6_cmd_3B.mp3', './Audios/quiz6_cmd_4A.mp3', './Audios/quiz6_cmd_4B.mp3', './Audios/quiz6_cmd_5A.mp3', './Audios/quiz6_cmd_5B.mp3', './Audios/quiz6_cmd_6.mp3', './Audios/quiz6_cmd_7A.mp3', './Audios/quiz6_cmd_7B.mp3', './Audios/quiz6_cmd_8.mp3', './Audios/quiz6_cmd_9A.mp3', './Audios/quiz6_cmd_9B.mp3', './Audios/quiz6_erro_10.mp3', './Audios/quiz6_erro_1A.mp3', './Audios/quiz6_erro_1B.mp3', './Audios/quiz6_erro_2_v2.mp3', './Audios/quiz6_erro_3A_v3.mp3', './Audios/quiz6_erro_3B_v2.mp3', './Audios/quiz6_erro_4A.mp3', './Audios/quiz6_erro_4B.mp3', './Audios/quiz6_erro_5A.mp3', './Audios/quiz6_erro_5B.mp3', './Audios/quiz6_erro_6A_v2.mp3', './Audios/quiz6_erro_6B_v4.mp3', './Audios/quiz6_arraste_9A.mp3', './Audios/quiz6_arraste_9B.mp3', './Audios/quiz6_erro_7A.mp3', './Audios/quiz6_erro_7B.mp3', './Audios/quiz6_erro_8.mp3', './Audios/quiz6_erro_9A.mp3', './Audios/quiz6_erro_9B.mp3', './Audios/coord6/p1_1A.mp3', './Audios/coord6/p1_8A.mp3', './Audios/coord6/p2_1A.mp3', './Audios/coord6/p2_2A.mp3', './Audios/coord6/p2_3A.mp3', './Audios/coord6/p2_4A.mp3', './Audios/coord6/p2_5A.mp3', './Audios/coord6/p2_6A.mp3', './Audios/coord6/p2_7A.mp3', './Audios/coord6/p2_8A.mp3', './Audios/coord6/p3_1A.mp3', './Audios/coord6/p3_2A.mp3', './Audios/coord6/p3_3A.mp3', './Audios/coord6/p3_4A.mp3', './Audios/coord6/p3_5A.mp3', './Audios/coord6/p3_6A.mp3', './Audios/coord6/p3_7A.mp3', './Audios/coord6/p3_8A.mp3', './Audios/coord6/p4_1A.mp3', './Audios/coord6/p4_1B.mp3', './Audios/coord6/p4_2A.mp3', './Audios/coord6/p4_2B.mp3', './Audios/coord6/p4_3A.mp3', './Audios/coord6/p4_3B.mp3', './Audios/coord6/p4_4A.mp3', './Audios/coord6/p4_4B.mp3', './Audios/coord6/p4_5A.mp3', './Audios/coord6/p4_5B.mp3', './Audios/coord6/p4_6A.mp3', './Audios/coord6/p4_6B.mp3', './Audios/coord6/p4_7A.mp3', './Audios/coord6/p4_7B.mp3', './Audios/coord6/p4_8A.mp3', './Audios/coord6/p4_8B.mp3', './Audios/coord6/p5_1A.mp3', './Audios/coord6/p5_1B.mp3', './Audios/coord6/p5_2A.mp3', './Audios/coord6/p5_2B.mp3', './Audios/coord6/p5_3A.mp3', './Audios/coord6/p5_3B.mp3', './Audios/coord6/p5_4A.mp3', './Audios/coord6/p5_4B.mp3', './Audios/coord6/p5_5A.mp3', './Audios/coord6/p5_5B.mp3', './Audios/coord6/p5_6A.mp3', './Audios/coord6/p5_6B.mp3', './Audios/coord6/p5_7A.mp3', './Audios/coord6/p5_7B.mp3', './Audios/coord6/p5_8A.mp3', './Audios/coord6/p5_8B.mp3', './Audios/coord6/p6_1A.mp3', './Audios/coord6/p6_1B.mp3', './Audios/coord6/p6_2A.mp3', './Audios/coord6/p6_2B.mp3', './Audios/coord6/p6_3A.mp3', './Audios/coord6/p6_4A.mp3', './Audios/coord6/p6_4B.mp3', './Audios/coord6/p6_5A.mp3', './Audios/coord6/p6_5B.mp3', './Audios/coord6/p6_6A.mp3', './Audios/coord6/p6_6B.mp3', './Audios/coord6/p6_7A.mp3', './Audios/coord6/p6_7B.mp3', './Audios/coord6/p6_8A.mp3', './Audios/coord6/p6_8B.mp3', './Audios/coord6/p7_1A.mp3', './Audios/coord6/p7_1B.mp3', './Audios/coord6/p7_2A.mp3', './Audios/coord6/p7_2B.mp3', './Audios/coord6/p7_3A.mp3', './Audios/coord6/p7_4A.mp3', './Audios/coord6/p7_4B.mp3', './Audios/coord6/p7_5A.mp3', './Audios/coord6/p7_5B.mp3', './Audios/coord6/p7_6A.mp3', './Audios/coord6/p7_6B.mp3', './Audios/coord6/p7_7A.mp3', './Audios/coord6/p7_7B.mp3', './Audios/coord6/p7_8A.mp3', './Audios/coord6/p7_8B.mp3', './Audios/quiz5_erro_A1.mp3', './Audios/quiz5_erro_A2_v2.mp3', './Audios/quiz5_erro_A3.mp3', './Audios/quiz5_erro_A4.mp3', './Audios/quiz5_erro_A5.mp3', './Audios/quiz5_erro_A6.mp3', './Audios/quiz5_erro_B1.mp3', './Audios/quiz5_erro_B2.mp3', './Audios/quiz5_erro_B3.mp3', './Audios/quiz5_erro_B4.mp3', './Audios/quiz5_erro_B5.mp3', './Audios/quiz5_erro_B6.mp3', './Audios/quiz4_cmd_5_v2.mp3', './Audios/quiz4_cmd_6.mp3', './Audios/quiz4_cmd_7.mp3', './Audios/quiz4_cmd_8.mp3', './Audios/quiz4_cmd_9_v2.mp3', './Audios/quiz4_cmd_10_v2.mp3',
  './Audios/congratsHg.mp3',
  './Audios/congratsBr.mp3',
  /* o slide 6: as principais famílias, os nomes e a origem deles */
  './Audios/audio_tabela_5.mp3',
  './Audios/audio_tabela_5.1.mp3',
  './Audios/audio_tabela_5.2.mp3',
  './Audios/audio_tabela_5A.mp3',
  './Audios/audio_tabela_5A1.mp3',
  './Audios/audio_tabela_5B.mp3',
  './Audios/audio_tabela_5B1.mp3',
  './Audios/audio_tabela_5C.mp3',
  './Audios/audio_tabela_5C1.mp3',
  './Audios/audio_tabela_5D.mp3',
  './Audios/audio_tabela_5D1.mp3',
  './Audios/audio_tabela_5E.mp3',
  './Audios/audio_tabela_5E1.mp3',
  /* o slide 7: os grupos A e B */
  './Audios/audio_tabela_6.mp3',
  './Audios/audio_tabela_6.1.mp3', './Audios/audio_tabela_6.1A.mp3', './Audios/audio_tabela_6.1B.mp3',
  './Audios/audio_tabela_6.2.mp3', './Audios/audio_tabela_6.2A.mp3', './Audios/audio_tabela_6.2B_v3.mp3',
  './Audios/audio_tabela_6.3.mp3', './Audios/audio_tabela_6.3A.mp3', './Audios/audio_tabela_6.3B.mp3',
  './Audios/audio_tabela_6.4A.mp3', './Audios/audio_tabela_6.4B.mp3',
  './Audios/audio_tabela_6.5.mp3', './Audios/audio_tabela_6.5A.mp3', './Audios/audio_tabela_6.5B.mp3',
  './Audios/audio_tabela_6.6A.mp3', './Audios/audio_tabela_6.6B.mp3',
  './Audios/audio_tabela_6.7A.mp3', './Audios/audio_tabela_6.7B.mp3',
  './Audios/audio_tabela_6.8A.mp3', './Audios/audio_tabela_6.8B.mp3',
  './Audios/audio_tabela_7_v2.mp3',
  './Audios/audio_tabela_7.1_v2.mp3',
  './Audios/audio_tabela_7.2.mp3',
  './Audios/audio_tabela_7.3.mp3',
  './Audios/audio_tabela_7.4.mp3',
  /* o slide 9: a natureza dos elementos */
  './Audios/audio_tabela_8.mp3',
  './Audios/audio_tabela_8.1.mp3',
  './Audios/audio_tabela_8.2.0.mp3',
  './Audios/audio_tabela_8.2_v2.mp3',
  './Audios/audio_tabela_8.3.mp3',
  './Audios/audio_tabela_8.4_v6.mp3',
  './Imagens/radio1.jpeg',
  './Imagens/radio2.jpeg',
  './Imagens/humphry_davy.jpeg',
  './Imagens/cal.jpeg',
  './Imagens/Dmitri_Mendeleev.jpg',
  /* as aberturas dos capítulos, uma por slide */
  './Audios/audio_tabela_1.0.mp3',
  './Audios/audio_tabela_2.0.mp3',
  './Audios/audio_tabela_3.0.mp3',
  './Audios/audio_tabela_4.0.mp3',
  './Audios/audio_tabela_5.0.mp3',
  './Audios/audio_tabela_6.0.mp3',
  './Audios/audio_tabela_7.0.mp3',
  './Audios/audio_tabela_8.0.mp3',
  './Audios/audio_tabela_9.0.mp3',
  './Audios/audio_tabela_9.mp3',
  './Audios/audio_tabela_9.1.mp3',
  './Audios/audio_tabela_9.2.mp3',
  './Audios/audio_tabela_9.3.mp3',
  './Audios/audio_tabela_9.3.0.mp3',
  './Audios/audio_tabela_9.3.1.mp3',
  './Audios/audio_tabela_9.3.2.mp3',
  './Audios/audio_tabela_9.3.3.mp3',
  './Audios/audio_tabela_9.3.4.mp3',
  './Audios/audio_tabela_9.3.5.mp3',
  './Audios/audio_tabela_9.3.6.mp3',
  './Audios/audio_tabela_9.3.7.mp3',
  './Audios/audio_tabela_9.3.8.mp3',
  './Audios/audio_tabela_9.3.9.mp3',
  './Audios/audio_tabela_9.3.10.mp3',
  './Imagens/diagrama.jpeg',
  './Imagens/pauling_recorte.webp',
  './Audios/audio_tabela_10.0.mp3',
  './Audios/audio_tabela_10.mp3',
  './Audios/audio_tabela_10.1.mp3',
  './Audios/audio_tabela_10.2.mp3',
  './Audios/audio_tabela_10.2.1.mp3',
  './Audios/audio_tabela_10.3.mp3',
  './Audios/audio_tabela_10.3.1.mp3',
  './Audios/audio_tabela_10.4.mp3',
  './Audios/audio_tabela_10.4.1.mp3',
  './Audios/audio_tabela_10.5.mp3',
  './Audios/audio_tabela_10.5.1.mp3',
  './Audios/audio_tabela_10.5.1.2.mp3',
  './Audios/audio_tabela_10.5.2.mp3',
  './Audios/audio_tabela_10.5.3.mp3',
  './Audios/audio_tabela_10.6.mp3',
  './Audios/audio_tabela_10.6.1.mp3',
  './Audios/audio_tabela_10.6.1.1.mp3',
  './Audios/audio_tabela_10.6.2.mp3',
  './Audios/audio_tabela_10.6.3.mp3',
  './Audios/audio_tabela_10.6.3.1.mp3',
  './Audios/audio_tabela_10.6.4.mp3',
  './Audios/audio_tabela_10.7.mp3',
  './Audios/audio_tabela_10.7.0.mp3',
  './Audios/audio_tabela_10.7.1.mp3',
  './Audios/audio_tabela_10.7.1A.mp3',
  './Audios/audio_tabela_10.7.2.mp3',
  './Audios/audio_tabela_10.7.3.mp3',
  './Audios/audio_tabela_10.7.4.mp3',
  './Audios/audio_tabela_10.7.5.mp3',
  './Audios/audio_tabela_10.7.6.mp3',
  './Audios/audio_tabela_10.7.7.mp3',
  './Audios/audio_tabela_10.7.8.mp3',
  './Audios/audio_tabela_10.7final.mp3',
  './Audios/quiz_final.mp3',
  './Imagens/linus_pauling.jpeg',
  './Imagens/henry_moseley.jpg',
  './videos/mercurio.mp4',
  './videos/amazonia.mp4',
  './Audios/quiz7_cmd_1A.mp3',
  './Audios/quiz7_cmd_1B.mp3',
  './Audios/quiz7_cmd_2.mp3',
  './Audios/quiz7_cmd_3.mp3',
  './Audios/quiz7_cmd_4.mp3',
  './Audios/quiz7_cmd_5.mp3',
  './Audios/quiz7_cmd_6.mp3',
  './Audios/quiz7_cmd_7.mp3',
  './Audios/quiz7_cmd_8.mp3',
  './Audios/quiz7_erro_1A.mp3',
  './Audios/quiz7_erro_1B.mp3',
  './Audios/quiz7_erro_2.mp3',
  './Audios/quiz7_erro_3neon.mp3',
  './Audios/quiz7_erro_3.mp3',
  './Audios/quiz7_erro_4.mp3',
  './Audios/quiz7_erro_5.mp3',
  './Audios/quiz7_erro_6.mp3',
  './Audios/quiz7_erro_7a.mp3',
  './Audios/quiz7_erro_7b.mp3',
  './Audios/quiz7_erro_7c.mp3',
  './Audios/quiz7_erro_7d.mp3',
  './Audios/quiz7_erro_7e.mp3',
  './Audios/quiz7_erro_7f.mp3',
  './Audios/quiz7_erro_7g.mp3',
  './Audios/quiz7_erro_8.mp3',
  './Audios/quiz8_cmd_1.mp3',
  './Audios/quiz8_cmd_2_v2.mp3',
  './Audios/quiz8_cmd_3.mp3',
  './Audios/quiz8_cmd_4.mp3',
  './Audios/quiz8_cmd_5.mp3',
  './Audios/quiz8_cmd_5b.mp3',
  './Audios/quiz8_cmd_6.mp3',
  './Audios/quiz8_cmd_6b.mp3',
  './Audios/quiz8_cmd_7.mp3',
  './Audios/quiz8_cmd_7b.mp3',
  './Audios/quiz8_cmd_8.mp3',
  './Audios/quiz8_erro_1_v2.mp3',
  './Audios/quiz8_erro_2.mp3',
  './Audios/quiz8_erro_3.mp3',
  './Audios/quiz8_erro_4_v2.mp3',
  './Audios/quiz8_erro_5a.mp3',
  './Audios/quiz8_erro_5b.mp3',
  './Audios/quiz8_erro_6a.mp3',
  './Audios/quiz8_erro_6b.mp3',
  './Audios/quiz8_erro_7a1.mp3',
  './Audios/quiz8_erro_7a2.mp3',
  './Audios/quiz8_erro_7a3.mp3',
  './Audios/quiz8_erro_7a4.mp3',
  './Audios/quiz8_erro_7a5.mp3',
  './Audios/quiz8_erro_7b1.mp3',
  './Audios/quiz8_erro_7b2.mp3',
  './Audios/quiz8_erro_7b3.mp3',
  './Audios/quiz8_erro_7b4.mp3',
  './Audios/quiz8_erro_7b5.mp3',
  './Audios/quiz8_erro_8a_v2.mp3',
  './Audios/quiz8_erro_8b.mp3',
  './Audios/vfx/flipcard.mp3',
  './Audios/vfx/right.mp3',
  './Audios/vfx/typing sound.mp3',
  './Audios/vfx/transition_cube.mp3',
  './fontes/fontes.css',
  './fontes/space-grotesk-normal-latin.woff2',
  './fontes/caveat-normal-latin.woff2',
  './fontes/space-grotesk-normal-latin-ext.woff2',
  './fontes/ibm-plex-sans-normal-latin.woff2',
  './fontes/ibm-plex-sans-normal-latin-ext.woff2',
  './fontes/ibm-plex-sans-400-italic-latin.woff2',
  './fontes/ibm-plex-sans-400-italic-latin-ext.woff2',
  './fontes/ibm-plex-mono-400-normal-latin.woff2',
  './fontes/ibm-plex-mono-400-normal-latin-ext.woff2',
  './fontes/ibm-plex-mono-500-normal-latin.woff2',
  './fontes/ibm-plex-mono-500-normal-latin-ext.woff2'
];

self.addEventListener('install', (ev) => {
  /* addAll é tudo-ou-nada: um arquivo que falte derruba a instalação
     inteira — e as narrações ainda não estão todas gravadas. Aqui cada
     um vai por si, e o que faltar simplesmente não entra. */
  ev.waitUntil(
    caches.open(CACHE)
      /* (v71.7) 'reload': cada arquivo vem da rede, e não do cache do
         navegador — senão um áudio regravado com o mesmo nome (a 1.3A)
         voltava a entrar velho no cache novo */
      .then(c => Promise.all(CASCA.map(u => c.add(new Request(u, { cache:'reload' })).catch(() => {}))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (ev) => {
  ev.waitUntil(
    caches.keys()
      .then(nomes => Promise.all(nomes.filter(n => n !== CACHE).map(n => caches.delete(n))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (ev) => {
  const req = ev.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  /* A PÁGINA VEM DA REDE PRIMEIRO. É ela que traz a versão nova; servida
     do cache, o aparelho abriria a versão velha depois de cada mudança e
     só veria a nova na abertura seguinte. Sem rede, vale a guardada. */
  if (req.mode === 'navigate'){
    ev.respondWith(
      fetch(req).then(resp => {
        if (resp && resp.ok){ const copia = resp.clone(); caches.open(CACHE).then(c => c.put(req, copia)); }
        return resp;
      }).catch(() => caches.match(req).then(g => g || caches.match('./tabela-periodica.html')))
    );
    return;
  }

  /* PRIMEIRO O QUE ESTÁ GUARDADO, e a rede atrás para atualizar.
     Sem internet, o app abre na hora; havendo rede, a cópia guardada
     se renova para a próxima vez. */
  ev.respondWith(
    caches.match(req).then(guardado => {
      const daRede = fetch(req, { cache:'no-cache' }).then(resp => {
        if (resp && resp.ok) caches.open(CACHE).then(c => c.put(req, resp.clone()));
        return resp;
      }).catch(() => guardado);
      return guardado || daRede;
    })
  );
});
