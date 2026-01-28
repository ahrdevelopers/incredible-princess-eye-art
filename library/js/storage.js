(function (lib, img, cjs, ss) {

var p; // shortcut to reference prototypes
lib.webFontTxtFilters = {}; 
var rect; // used to reference frame bounds

// library properties:
lib.properties = {
	width: 800,
	height: 600,
	fps: 32,
	color: "#FFFFFF",
	opacity: 1.00,
	webfonts: {},
	manifest: [
		{src:"library/images/storage_atlas_.png", id:"storage_atlas_"},
		{src:"library/images/storage_atlas_2.png", id:"storage_atlas_2"},
		{src:"library/images/storage_atlas_3.png", id:"storage_atlas_3"},
		{src:"library/images/storage_atlas_4.png", id:"storage_atlas_4"},
		{src:"library/images/storage_atlas_5.png", id:"storage_atlas_5"},
		{src:"library/images/storage_atlas_6.png", id:"storage_atlas_6"},
		{src:"library/images/storage_atlas_7.png", id:"storage_atlas_7"},
		{src:"library/images/storage_atlas_8.png", id:"storage_atlas_8"},
		{src:"library/images/storage_atlas_9.png", id:"storage_atlas_9"},
		{src:"library/images/storage_atlas_10.png", id:"storage_atlas_10"},
		{src:"library/images/storage_atlas_11.png", id:"storage_atlas_11"},
		{src:"library/images/storage_atlas_12.png", id:"storage_atlas_12"}
	]
};



lib.ssMetadata = [
		{name:"storage_atlas_", frames: [[0,602,1200,600],[0,0,1200,600]]},
		{name:"storage_atlas_2", frames: [[0,0,1200,600],[0,602,1200,600]]},
		{name:"storage_atlas_3", frames: [[0,602,600,600],[0,0,1123,600]]},
		{name:"storage_atlas_4", frames: [[0,301,1200,200],[0,0,893,299],[0,503,708,296],[642,801,640,280],[0,801,640,280]]},
		{name:"storage_atlas_5", frames: [[0,402,500,300],[502,402,476,310],[0,0,443,373],[382,714,450,316],[834,714,450,316],[445,0,400,400],[0,704,380,380],[847,0,380,380]]},
		{name:"storage_atlas_6", frames: [[865,572,380,260],[0,0,488,289],[380,784,394,231],[423,301,520,224],[423,527,440,255],[0,978,378,302],[490,0,430,299],[0,624,368,352],[380,1017,440,205],[945,287,352,283],[0,291,421,331],[822,834,302,280],[922,0,353,285],[822,1116,460,180]]},
		{name:"storage_atlas_7", frames: [[142,959,200,300],[794,879,200,300],[462,0,460,180],[0,656,140,441],[0,182,391,206],[295,442,400,177],[697,540,414,170],[924,0,311,264],[0,390,293,264],[964,266,311,224],[996,944,276,202],[295,621,359,178],[697,266,265,272],[531,879,261,231],[393,182,302,258],[142,801,387,156],[344,1112,374,156],[656,712,384,165],[1113,492,150,450],[0,0,460,180]]},
		{name:"storage_atlas_8", frames: [[0,0,301,185],[404,789,200,261],[707,263,200,261],[909,263,200,261],[404,526,200,261],[606,526,200,261],[606,789,200,261],[303,146,200,261],[0,187,200,261],[881,0,200,261],[0,976,200,261],[505,263,200,261],[1083,0,200,261],[0,713,200,261],[0,450,200,261],[679,0,200,261],[808,1034,410,125],[808,907,410,125],[404,1052,323,150],[808,653,410,125],[303,0,374,144],[808,780,410,125],[808,526,410,125],[202,935,200,261],[202,672,200,261],[202,409,200,261]]},
		{name:"storage_atlas_9", frames: [[928,848,230,210],[928,1060,230,210],[464,212,230,210],[464,848,230,210],[0,424,230,210],[232,1060,230,210],[464,1060,230,210],[696,212,230,210],[0,848,230,210],[232,848,230,210],[0,212,230,210],[464,0,230,210],[696,636,230,210],[928,424,230,210],[464,424,230,210],[0,636,230,210],[696,0,230,210],[928,636,230,210],[928,0,230,210],[464,636,230,210],[0,1060,230,210],[696,424,230,210],[696,848,230,210],[928,212,230,210],[0,0,230,210],[232,0,230,210],[232,424,230,210],[232,636,230,210],[696,1060,230,210],[232,212,230,210]]},
		{name:"storage_atlas_10", frames: [[928,0,338,142],[726,1005,200,212],[928,1005,343,123],[928,144,340,131],[696,0,230,210],[0,0,230,210],[464,0,230,210],[232,0,230,210],[484,212,240,180],[968,277,240,180],[242,394,240,180],[0,212,240,180],[242,212,240,180],[0,394,240,180],[726,277,240,180],[242,940,240,180],[484,940,240,180],[0,641,240,180],[968,641,240,180],[0,823,240,180],[484,758,240,180],[726,459,240,180],[726,823,240,180],[968,459,240,180],[242,758,240,180],[0,1005,240,180],[242,576,240,180],[484,576,240,180],[484,394,240,180],[726,641,240,180],[968,823,240,180]]},
		{name:"storage_atlas_11", frames: [[858,0,190,190],[390,129,180,180],[0,968,190,190],[563,869,150,163],[533,1034,150,163],[381,1003,150,163],[1107,162,150,163],[192,499,180,180],[743,376,287,96],[512,0,344,112],[572,114,180,180],[1050,0,220,160],[0,392,190,190],[0,1218,340,80],[342,1218,293,80],[754,192,351,90],[388,403,297,100],[390,311,351,90],[202,0,308,127],[562,505,216,113],[754,284,351,90],[374,666,229,114],[374,782,307,85],[0,0,200,198],[202,129,186,188],[192,319,194,178],[192,1045,187,171],[374,869,187,132],[374,505,186,159],[0,200,190,190],[0,584,190,190],[0,776,190,190],[192,863,180,180],[192,681,180,180],[897,1002,180,130],[780,474,180,130],[969,606,180,130],[605,620,180,130],[969,738,180,130],[1107,327,180,130],[715,1002,180,130],[685,1134,180,130],[787,738,180,130],[867,1134,180,130],[715,870,180,130],[787,606,180,130],[962,474,180,130],[897,870,180,130]]},
		{name:"storage_atlas_12", frames: [[540,335,120,120],[204,347,120,120],[662,335,120,120],[808,315,120,120],[1203,247,90,50],[808,253,90,50],[906,437,120,120],[784,437,120,120],[0,365,120,120],[1028,437,120,120],[204,296,48,48],[1026,559,80,124],[930,315,120,120],[742,559,180,60],[560,519,180,60],[378,519,180,60],[560,457,180,60],[378,457,180,60],[0,533,180,60],[0,0,280,80],[0,715,220,30],[1148,649,40,40],[326,347,50,239],[586,253,220,80],[102,595,55,58],[1174,0,107,112],[984,0,188,114],[604,0,196,114],[434,72,168,126],[908,247,293,66],[742,457,40,55],[0,487,40,43],[1283,0,10,11],[908,122,69,94],[0,595,100,73],[204,234,57,60],[182,571,99,100],[122,365,23,38],[378,347,31,31],[190,747,50,50],[444,707,40,147],[282,72,150,142],[1150,437,50,210],[152,234,50,297],[802,0,180,120],[283,571,40,40],[862,621,40,40],[42,487,40,40],[84,487,40,40],[742,514,40,40],[598,747,40,40],[640,747,40,40],[682,747,40,40],[556,747,40,40],[514,747,40,40],[136,747,25,200],[1071,685,26,200],[28,747,25,200],[109,747,25,200],[163,747,25,200],[55,747,25,200],[82,747,25,200],[486,707,26,200],[0,747,26,200],[1250,695,50,124],[1244,437,39,256],[1202,437,40,256],[1108,559,38,256],[1052,315,120,120],[1174,315,120,120],[767,705,100,80],[1148,695,100,80],[133,82,131,150],[0,82,131,150],[266,216,150,129],[1136,116,150,129],[0,234,150,129],[604,116,150,129],[984,116,150,129],[434,200,150,129],[756,122,150,129],[418,331,120,120],[204,469,100,100],[525,663,240,40],[378,581,240,40],[620,621,240,40],[283,623,240,40],[283,665,240,40],[767,663,240,40],[0,673,240,40],[525,705,240,40],[869,705,200,40],[242,707,200,40],[282,0,320,70],[924,559,100,100]]}
];


lib.webfontAvailable = function(family) { 
	lib.properties.webfonts[family] = true;
	var txtFilters = lib.webFontTxtFilters && lib.webFontTxtFilters[family] || [];
	for(var f = 0; f < txtFilters.length; ++f) {
		txtFilters[f].updateCache();
	}
};
// symbols:



(lib.again_1_img = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.animation_for_pointer_1_img = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.background_1_img = function() {
	this.spriteSheet = ss["storage_atlas_"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.background_2_img = function() {
	this.spriteSheet = ss["storage_atlas_2"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.banner_1_img = function() {
	this.spriteSheet = ss["storage_atlas_7"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.banner_2_img = function() {
	this.spriteSheet = ss["storage_atlas_7"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.banner_play_1_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.banner_play_2_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.bg_large_buttons_img = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.bg_small_buttons_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.bg_title_img = function() {
	this.spriteSheet = ss["storage_atlas_7"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.blesk3_img = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.blesk4_img = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.blesk5_img = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.blesk6_img = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.copyright_img = function() {
	this.spriteSheet = ss["storage_atlas_5"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.corner_filters_img = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.credits_1_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.curtain_1_img = function() {
	this.spriteSheet = ss["storage_atlas_"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.curtain_2_img = function() {
	this.spriteSheet = ss["storage_atlas_2"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.curtain_3_img = function() {
	this.spriteSheet = ss["storage_atlas_3"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.eye_img = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.eyelashes1_img = function() {
	this.spriteSheet = ss["storage_atlas_8"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.eyelashes2_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.eyelashes3_img = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.face_img = function() {
	this.spriteSheet = ss["storage_atlas_3"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.facebook_img = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.filters_bg_img = function() {
	this.spriteSheet = ss["storage_atlas_6"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.filters_exit_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.filters_open_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.free_games_1_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.free_games_2_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.full_screen_1_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.full_screen_2_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.gravity_explosion_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.gubka_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.hint_1_img = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.hint_2_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.hint_filter_arrow_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.hint_filter_de_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(13);
}).prototype = p = new cjs.Sprite();



(lib.hint_filter_en_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(14);
}).prototype = p = new cjs.Sprite();



(lib.hint_filter_es_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(15);
}).prototype = p = new cjs.Sprite();



(lib.hint_filter_fr_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(16);
}).prototype = p = new cjs.Sprite();



(lib.hint_filter_pt_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(17);
}).prototype = p = new cjs.Sprite();



(lib.hint_filter_ru_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(18);
}).prototype = p = new cjs.Sprite();



(lib.indicator_1_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(19);
}).prototype = p = new cjs.Sprite();



(lib.indicator_2_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(20);
}).prototype = p = new cjs.Sprite();



(lib.indicator_part_4_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(21);
}).prototype = p = new cjs.Sprite();



(lib.instruction_1_img = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.kist1_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(22);
}).prototype = p = new cjs.Sprite();



(lib.kist2_img = function() {
	this.spriteSheet = ss["storage_atlas_7"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.location_0_1_img = function() {
	this.spriteSheet = ss["storage_atlas_8"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.location_0_2_img = function() {
	this.spriteSheet = ss["storage_atlas_8"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.location_0_3_img = function() {
	this.spriteSheet = ss["storage_atlas_8"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.location_0_4_img = function() {
	this.spriteSheet = ss["storage_atlas_8"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.location_0_5_img = function() {
	this.spriteSheet = ss["storage_atlas_8"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.location_0_6_img = function() {
	this.spriteSheet = ss["storage_atlas_8"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.location_0_7_img = function() {
	this.spriteSheet = ss["storage_atlas_8"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.location_1_1_img = function() {
	this.spriteSheet = ss["storage_atlas_8"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.location_1_2_img = function() {
	this.spriteSheet = ss["storage_atlas_8"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.location_1_3_img = function() {
	this.spriteSheet = ss["storage_atlas_8"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.location_1_4_img = function() {
	this.spriteSheet = ss["storage_atlas_8"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.location_1_5_img = function() {
	this.spriteSheet = ss["storage_atlas_8"];
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.location_1_6_img = function() {
	this.spriteSheet = ss["storage_atlas_8"];
	this.gotoAndStop(13);
}).prototype = p = new cjs.Sprite();



(lib.location_1_7_img = function() {
	this.spriteSheet = ss["storage_atlas_8"];
	this.gotoAndStop(14);
}).prototype = p = new cjs.Sprite();



(lib.location_shadow_img = function() {
	this.spriteSheet = ss["storage_atlas_8"];
	this.gotoAndStop(15);
}).prototype = p = new cjs.Sprite();



(lib.logo_1_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(23);
}).prototype = p = new cjs.Sprite();



(lib.logotype_img = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(13);
}).prototype = p = new cjs.Sprite();



(lib.lower_shadow_img = function() {
	this.spriteSheet = ss["storage_atlas_4"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.make1_1_img = function() {
	this.spriteSheet = ss["storage_atlas_7"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.make1_2_img = function() {
	this.spriteSheet = ss["storage_atlas_7"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.make1_3_img = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(14);
}).prototype = p = new cjs.Sprite();



(lib.make1_4_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(24);
}).prototype = p = new cjs.Sprite();



(lib.make1_5_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(25);
}).prototype = p = new cjs.Sprite();



(lib.make1_6_img = function() {
	this.spriteSheet = ss["storage_atlas_5"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.make1_7_img = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(15);
}).prototype = p = new cjs.Sprite();



(lib.make1_8_img = function() {
	this.spriteSheet = ss["storage_atlas_8"];
	this.gotoAndStop(16);
}).prototype = p = new cjs.Sprite();



(lib.make1_9_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(26);
}).prototype = p = new cjs.Sprite();



(lib.make2_1_img = function() {
	this.spriteSheet = ss["storage_atlas_6"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.make2_2_img = function() {
	this.spriteSheet = ss["storage_atlas_6"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.make2_3_img = function() {
	this.spriteSheet = ss["storage_atlas_7"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.make2_4_img = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(16);
}).prototype = p = new cjs.Sprite();



(lib.make2_5_img = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(17);
}).prototype = p = new cjs.Sprite();



(lib.make2_6_img = function() {
	this.spriteSheet = ss["storage_atlas_8"];
	this.gotoAndStop(17);
}).prototype = p = new cjs.Sprite();



(lib.make2_7_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(27);
}).prototype = p = new cjs.Sprite();



(lib.make3_1_img = function() {
	this.spriteSheet = ss["storage_atlas_4"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.make3_2_img = function() {
	this.spriteSheet = ss["storage_atlas_6"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.make3_3_img = function() {
	this.spriteSheet = ss["storage_atlas_7"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.make3_4_img = function() {
	this.spriteSheet = ss["storage_atlas_7"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.make3_5_img = function() {
	this.spriteSheet = ss["storage_atlas_8"];
	this.gotoAndStop(18);
}).prototype = p = new cjs.Sprite();



(lib.make3_6_img = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(18);
}).prototype = p = new cjs.Sprite();



(lib.make3_7_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(28);
}).prototype = p = new cjs.Sprite();



(lib.make3_8_img = function() {
	this.spriteSheet = ss["storage_atlas_6"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.make3_9_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.make4_1_img = function() {
	this.spriteSheet = ss["storage_atlas_6"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.make4_2_img = function() {
	this.spriteSheet = ss["storage_atlas_7"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.make4_3_img = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(19);
}).prototype = p = new cjs.Sprite();



(lib.make4_4_img = function() {
	this.spriteSheet = ss["storage_atlas_7"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.make4_5_img = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(20);
}).prototype = p = new cjs.Sprite();



(lib.make4_6_img = function() {
	this.spriteSheet = ss["storage_atlas_8"];
	this.gotoAndStop(19);
}).prototype = p = new cjs.Sprite();



(lib.make4_7_img = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(21);
}).prototype = p = new cjs.Sprite();



(lib.make5_1_img = function() {
	this.spriteSheet = ss["storage_atlas_6"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.make5_2_img = function() {
	this.spriteSheet = ss["storage_atlas_6"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.make5_3_img = function() {
	this.spriteSheet = ss["storage_atlas_7"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.make5_4_img = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(22);
}).prototype = p = new cjs.Sprite();



(lib.make5_5_img = function() {
	this.spriteSheet = ss["storage_atlas_6"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.make5_6_img = function() {
	this.spriteSheet = ss["storage_atlas_8"];
	this.gotoAndStop(20);
}).prototype = p = new cjs.Sprite();



(lib.make5_7_img = function() {
	this.spriteSheet = ss["storage_atlas_8"];
	this.gotoAndStop(21);
}).prototype = p = new cjs.Sprite();



(lib.make6_1_img = function() {
	this.spriteSheet = ss["storage_atlas_5"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.make6_2_img = function() {
	this.spriteSheet = ss["storage_atlas_4"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.make6_3_img = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(23);
}).prototype = p = new cjs.Sprite();



(lib.make6_4_1_img = function() {
	this.spriteSheet = ss["storage_atlas_5"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.make6_4_img = function() {
	this.spriteSheet = ss["storage_atlas_5"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.make6_5_img = function() {
	this.spriteSheet = ss["storage_atlas_6"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.make6_6_img = function() {
	this.spriteSheet = ss["storage_atlas_6"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.make6_7_img = function() {
	this.spriteSheet = ss["storage_atlas_6"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.make7_10_img = function() {
	this.spriteSheet = ss["storage_atlas_8"];
	this.gotoAndStop(22);
}).prototype = p = new cjs.Sprite();



(lib.make7_1_img = function() {
	this.spriteSheet = ss["storage_atlas_6"];
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.make7_2_img = function() {
	this.spriteSheet = ss["storage_atlas_7"];
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.make7_3_img = function() {
	this.spriteSheet = ss["storage_atlas_7"];
	this.gotoAndStop(13);
}).prototype = p = new cjs.Sprite();



(lib.make7_4_img = function() {
	this.spriteSheet = ss["storage_atlas_7"];
	this.gotoAndStop(14);
}).prototype = p = new cjs.Sprite();



(lib.make7_5_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.make7_6_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(29);
}).prototype = p = new cjs.Sprite();



(lib.make7_7_img = function() {
	this.spriteSheet = ss["storage_atlas_7"];
	this.gotoAndStop(15);
}).prototype = p = new cjs.Sprite();



(lib.make7_8_img = function() {
	this.spriteSheet = ss["storage_atlas_7"];
	this.gotoAndStop(16);
}).prototype = p = new cjs.Sprite();



(lib.make7_9_img = function() {
	this.spriteSheet = ss["storage_atlas_7"];
	this.gotoAndStop(17);
}).prototype = p = new cjs.Sprite();



(lib.more_games_10_img = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(24);
}).prototype = p = new cjs.Sprite();



(lib.more_games_11_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(30);
}).prototype = p = new cjs.Sprite();



(lib.more_games_12_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(31);
}).prototype = p = new cjs.Sprite();



(lib.more_games_13_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(32);
}).prototype = p = new cjs.Sprite();



(lib.more_games_14_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(33);
}).prototype = p = new cjs.Sprite();



(lib.more_games_15_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(34);
}).prototype = p = new cjs.Sprite();



(lib.more_games_16_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(35);
}).prototype = p = new cjs.Sprite();



(lib.more_games_17_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(36);
}).prototype = p = new cjs.Sprite();



(lib.more_games_18_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(37);
}).prototype = p = new cjs.Sprite();



(lib.more_games_19_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(38);
}).prototype = p = new cjs.Sprite();



(lib.more_games_1_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(39);
}).prototype = p = new cjs.Sprite();



(lib.more_games_2_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(40);
}).prototype = p = new cjs.Sprite();



(lib.more_games_3_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(41);
}).prototype = p = new cjs.Sprite();



(lib.more_games_4_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(42);
}).prototype = p = new cjs.Sprite();



(lib.more_games_5_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(43);
}).prototype = p = new cjs.Sprite();



(lib.more_games_6_img = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(25);
}).prototype = p = new cjs.Sprite();



(lib.more_games_7_img = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(26);
}).prototype = p = new cjs.Sprite();



(lib.more_games_8_img = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(27);
}).prototype = p = new cjs.Sprite();



(lib.more_games_9_img = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(28);
}).prototype = p = new cjs.Sprite();



(lib.nav_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(44);
}).prototype = p = new cjs.Sprite();



(lib.next_1_img = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(29);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_0_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(45);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_1_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(46);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_2_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(47);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_3_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(48);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_4_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(49);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_5_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(50);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_6_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(51);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_7_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(52);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_8_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(53);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_9_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(54);
}).prototype = p = new cjs.Sprite();



(lib.pencil1_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(55);
}).prototype = p = new cjs.Sprite();



(lib.pencil2_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(56);
}).prototype = p = new cjs.Sprite();



(lib.pencil3_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(57);
}).prototype = p = new cjs.Sprite();



(lib.pencil4_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(58);
}).prototype = p = new cjs.Sprite();



(lib.pencil5_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(59);
}).prototype = p = new cjs.Sprite();



(lib.pencil6_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(60);
}).prototype = p = new cjs.Sprite();



(lib.pencil7_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(61);
}).prototype = p = new cjs.Sprite();



(lib.pencil8_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(62);
}).prototype = p = new cjs.Sprite();



(lib.pencil9_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(63);
}).prototype = p = new cjs.Sprite();



(lib.photo_1_img = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(30);
}).prototype = p = new cjs.Sprite();



(lib.play_1_img = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(31);
}).prototype = p = new cjs.Sprite();



(lib.podlogka_img = function() {
	this.spriteSheet = ss["storage_atlas_7"];
	this.gotoAndStop(18);
}).prototype = p = new cjs.Sprite();



(lib.podvodka1_1_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(64);
}).prototype = p = new cjs.Sprite();



(lib.podvodka1_2_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(65);
}).prototype = p = new cjs.Sprite();



(lib.podvodka1_3_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(66);
}).prototype = p = new cjs.Sprite();



(lib.podvodka1_4_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(67);
}).prototype = p = new cjs.Sprite();



(lib.pointer_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(68);
}).prototype = p = new cjs.Sprite();



(lib.radio_button_0_img = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(32);
}).prototype = p = new cjs.Sprite();



(lib.radio_button_1_img = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(33);
}).prototype = p = new cjs.Sprite();



(lib.redirect_0_img = function() {
	this.spriteSheet = ss["storage_atlas_5"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.redirect_1_img = function() {
	this.spriteSheet = ss["storage_atlas_5"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.redirect_2_img = function() {
	this.spriteSheet = ss["storage_atlas_5"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.remove_1_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(69);
}).prototype = p = new cjs.Sprite();



(lib.rewards_1_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(70);
}).prototype = p = new cjs.Sprite();



(lib.rewards_2_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(71);
}).prototype = p = new cjs.Sprite();



(lib.rouge11_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(72);
}).prototype = p = new cjs.Sprite();



(lib.rouge8_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(73);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_0_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_10_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_11_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_12_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_13_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_14_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_15_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_16_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_17_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_18_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_19_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_1_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_20_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_21_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_22_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_23_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_24_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_25_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(13);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_26_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(14);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_27_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(15);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_28_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(16);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_29_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(17);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_2_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(18);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_30_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(19);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_31_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(20);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_32_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(21);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_33_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(22);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_3_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(23);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_4_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(24);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_5_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(25);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_6_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(26);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_7_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(27);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_8_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(28);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_9_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(29);
}).prototype = p = new cjs.Sprite();



(lib.select1_img = function() {
	this.spriteSheet = ss["storage_atlas_8"];
	this.gotoAndStop(23);
}).prototype = p = new cjs.Sprite();



(lib.select4_img = function() {
	this.spriteSheet = ss["storage_atlas_8"];
	this.gotoAndStop(24);
}).prototype = p = new cjs.Sprite();



(lib.select5_img = function() {
	this.spriteSheet = ss["storage_atlas_8"];
	this.gotoAndStop(25);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_0_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_10_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_11_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_12_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_13_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_14_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(13);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_15_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(14);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_16_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(15);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_17_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(16);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_18_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(17);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_19_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(18);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_1_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(19);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_20_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(20);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_21_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(21);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_22_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(22);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_2_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(23);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_3_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(24);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_4_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(25);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_5_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(26);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_6_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(27);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_7_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(28);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_8_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(29);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_9_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(30);
}).prototype = p = new cjs.Sprite();



(lib.shadows12_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(74);
}).prototype = p = new cjs.Sprite();



(lib.shadows15_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(75);
}).prototype = p = new cjs.Sprite();



(lib.shadows1_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(76);
}).prototype = p = new cjs.Sprite();



(lib.shadows24_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(77);
}).prototype = p = new cjs.Sprite();



(lib.shadows28_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(78);
}).prototype = p = new cjs.Sprite();



(lib.shadows5_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(79);
}).prototype = p = new cjs.Sprite();



(lib.shadows6_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(80);
}).prototype = p = new cjs.Sprite();



(lib.sound_1_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(81);
}).prototype = p = new cjs.Sprite();



(lib.sound_2_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(82);
}).prototype = p = new cjs.Sprite();



(lib.text_rewards_ar_img = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(34);
}).prototype = p = new cjs.Sprite();



(lib.text_rewards_bg_img = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(35);
}).prototype = p = new cjs.Sprite();



(lib.text_rewards_de_img = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(36);
}).prototype = p = new cjs.Sprite();



(lib.text_rewards_en_img = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(37);
}).prototype = p = new cjs.Sprite();



(lib.text_rewards_es_img = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(38);
}).prototype = p = new cjs.Sprite();



(lib.text_rewards_fr_img = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(39);
}).prototype = p = new cjs.Sprite();



(lib.text_rewards_hi_img = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(40);
}).prototype = p = new cjs.Sprite();



(lib.text_rewards_id_img = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(41);
}).prototype = p = new cjs.Sprite();



(lib.text_rewards_it_img = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(42);
}).prototype = p = new cjs.Sprite();



(lib.text_rewards_ja_img = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(43);
}).prototype = p = new cjs.Sprite();



(lib.text_rewards_pt_img = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(44);
}).prototype = p = new cjs.Sprite();



(lib.text_rewards_ru_img = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(45);
}).prototype = p = new cjs.Sprite();



(lib.text_rewards_tr_img = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(46);
}).prototype = p = new cjs.Sprite();



(lib.text_rewards_zh_img = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(47);
}).prototype = p = new cjs.Sprite();



(lib.title_antiblocking_ads_en_img = function() {
	this.spriteSheet = ss["storage_atlas_4"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.title_antiblocking_ads_ru_img = function() {
	this.spriteSheet = ss["storage_atlas_4"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.title_en_img = function() {
	this.spriteSheet = ss["storage_atlas_6"];
	this.gotoAndStop(13);
}).prototype = p = new cjs.Sprite();



(lib.title_filter_0_en_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(83);
}).prototype = p = new cjs.Sprite();



(lib.title_filter_0_ru_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(84);
}).prototype = p = new cjs.Sprite();



(lib.title_filter_1_en_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(85);
}).prototype = p = new cjs.Sprite();



(lib.title_filter_1_ru_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(86);
}).prototype = p = new cjs.Sprite();



(lib.title_filter_2_en_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(87);
}).prototype = p = new cjs.Sprite();



(lib.title_filter_2_ru_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(88);
}).prototype = p = new cjs.Sprite();



(lib.title_filter_3_en_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(89);
}).prototype = p = new cjs.Sprite();



(lib.title_filter_3_ru_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(90);
}).prototype = p = new cjs.Sprite();



(lib.title_filter_en_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(91);
}).prototype = p = new cjs.Sprite();



(lib.title_filter_ru_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(92);
}).prototype = p = new cjs.Sprite();



(lib.title_redirect_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(93);
}).prototype = p = new cjs.Sprite();



(lib.title_ru_img = function() {
	this.spriteSheet = ss["storage_atlas_7"];
	this.gotoAndStop(19);
}).prototype = p = new cjs.Sprite();



(lib.track_move_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(94);
}).prototype = p = new cjs.Sprite();



(lib.text_rewards_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{en:0,ru:1,de:2,fr:3,it:4,es:5,pt:6,tr:7,ja:8,hi:9,ar:10,id:11,zh:12});

	// graph
	this.instance = new lib.text_rewards_en_img();
	this.instance.setTransform(-90,-65);

	this.instance_1 = new lib.text_rewards_ru_img();
	this.instance_1.setTransform(-90,-65);

	this.instance_2 = new lib.text_rewards_de_img();
	this.instance_2.setTransform(-90,-65);

	this.instance_3 = new lib.text_rewards_fr_img();
	this.instance_3.setTransform(-90,-65);

	this.instance_4 = new lib.text_rewards_it_img();
	this.instance_4.setTransform(-90,-65);

	this.instance_5 = new lib.text_rewards_es_img();
	this.instance_5.setTransform(-90,-65);

	this.instance_6 = new lib.text_rewards_pt_img();
	this.instance_6.setTransform(-90,-65);

	this.instance_7 = new lib.text_rewards_tr_img();
	this.instance_7.setTransform(-90,-65);

	this.instance_8 = new lib.text_rewards_ja_img();
	this.instance_8.setTransform(-90,-65);

	this.instance_9 = new lib.text_rewards_hi_img();
	this.instance_9.setTransform(-90,-65);

	this.instance_10 = new lib.text_rewards_ar_img();
	this.instance_10.setTransform(-90,-65);

	this.instance_11 = new lib.text_rewards_id_img();
	this.instance_11.setTransform(-90,-65);

	this.instance_12 = new lib.text_rewards_zh_img();
	this.instance_12.setTransform(-90,-65);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance_7}]},1).to({state:[{t:this.instance_8}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_10}]},1).to({state:[{t:this.instance_11}]},1).to({state:[{t:this.instance_12}]},1).wait(1));

	// bg
	this.instance_13 = new lib.text_rewards_bg_img();
	this.instance_13.setTransform(-90,-65);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(13));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-65,180,130);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.rewards_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.rewards_2_img();
	this.instance.setTransform(-50,-40);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-40,100,80);
p.frameBounds = [rect];


(lib.rewards_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.rewards_1_img();
	this.instance.setTransform(-50,-40);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-40,100,80);
p.frameBounds = [rect];


(lib.title_redirect_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.title_redirect_img();
	this.instance.setTransform(-160,-35);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-160,-35,320,70);
p.frameBounds = [rect];


(lib.redirect_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.redirect_2_img();
	this.instance.setTransform(-190,-190);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-190,-190,380,380);
p.frameBounds = [rect];


(lib.redirect_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.redirect_1_img();
	this.instance.setTransform(-190,-190);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-190,-190,380,380);
p.frameBounds = [rect];


(lib.redirect_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.redirect_0_img();
	this.instance.setTransform(-200,-200);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-200,400,400);
p.frameBounds = [rect];


(lib.redirect_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.498)").s().p("EhdvAu3MAAAhdtMC7fAAAMAAABdtg");
	this.shape.setTransform(400,300);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.preloader_18_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#F77EBB").s().p("AiVAAICVhiICWBiIiWBjg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// graph
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F82991").s().p("AkqAAIEqjGIErDGIkrDHg");

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-30,-20,60,40);
p.frameBounds = [rect];


(lib.preloader_15_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["rgba(255,255,255,0)","#FFFFFF"],[0,1],5.8,10.1,-7.6,-13.1).s().p("AhHCHQhAgCgYgqQgXgoAdg2QAeg5BEgmQBAgmA/ACQBAACAYApQAXApgeA2QgdA4hCAnQg+Akg9AAIgGAAg");
	this.shape.setTransform(-54,-91.1,1.97,1.97);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.lf(["rgba(255,255,255,0)","#FFFFFF"],[0,1],-2.2,5.9,3,-7.9).s().p("AgUA7QglgHgUgVQgUgVAKgXQAJgZAggMQAhgOAjAHQAlAFAUAVQATAWgJAWQgKAZggAMQgXAKgYAAQgKAAgKgBg");
	this.shape_1.setTransform(0.2,-117.4,1.97,1.97);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	// graph
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.lf(["#FFFFFF","rgba(255,255,255,0)"],[0,0.976],-0.8,-102.7,-0.7,33.2).s().p("AmUFDQioiGABi9QgBi9CoiGQCoiGDsAAQDtAACoCGQCnCGAAC9QAAC9inCGQioCGjtABQjsgBioiGg");
	this.shape_2.setTransform(0.5,-47.8,1.97,1.97);

	this.timeline.addTween(cjs.Tween.get(this.shape_2).wait(1));

	// graph
	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.lf(["rgba(152,172,255,0)","#BFC2FF"],[0,1],0.5,4.5,0.5,38.5).s().p("Am5B1QivitgIjzQALC0CsB/QC3CKECAAQEDAAC4iKQCph/ANiyQgJDyitCsQi4C3kDAAQkCAAi3i3g");
	this.shape_3.setTransform(0,64.1,1.97,1.97);

	this.timeline.addTween(cjs.Tween.get(this.shape_3).wait(1));

	// graph
	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.rf(["rgba(255,145,175,0)","#E023A0","rgba(205,24,144,0)"],[0,0.667,1],17,-23,0,17,-23,112.1).s().p("An1H2QjQjQAAkmQAAklDQjQQDQjQElAAQEmAADQDQQDQDQAAElQAAEmjQDQQjQDQkmAAQklAAjQjQg");
	this.shape_4.setTransform(0,0,1.97,1.97);

	this.timeline.addTween(cjs.Tween.get(this.shape_4).wait(1));

	// graph
	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.lf(["#F252BC","#F87BCE"],[0,1],0,63,0,-69).s().p("An1H2QjQjQAAkmQAAklDQjQQDQjQElAAQEmAADQDQQDQDQAAElQAAEmjQDQQjQDQkmAAQklAAjQjQg");
	this.shape_5.setTransform(0,0,1.97,1.97);

	this.timeline.addTween(cjs.Tween.get(this.shape_5).wait(1));

	// graph
	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("rgba(0,0,0,0.2)").s().p("AvcPeQmbmaAApEQAApDGbmZQGZmbJDAAQJEAAGaGbQGZGZAAJDQAAJEmZGaQmaGZpEAAQpDAAmZmZg");
	this.shape_6.setTransform(4.7,4.7);

	this.timeline.addTween(cjs.Tween.get(this.shape_6).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-140,-140,284.7,284.7);
p.frameBounds = [rect];


(lib.preloader_13_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["#FFFFFF","#FFCCFF"],[0,1],0,-59.9,0,60).s().p("AmoJIQgZgRgPgbQgOgeAAggIAAu7QAAggAOgeQAPgbAZgRQAZgQAdAAQAdAAAaAQILkHfQAZARAPAcQAOAcAAAfQAAAggOAcQgPAcgZARIrkHfQgaAQgdAAQgdAAgZgQg");
	this.shape.setTransform(2,0);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-46,-60,96,120);
p.frameBounds = [rect];


(lib.preloader_11_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("A07FeQigAAAAihIAAl5QAAihCgAAMAp3AAAQCgAAAAChIAAF5QAAChigAAg");
	this.shape.setTransform(150,35);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,300,70);
p.frameBounds = [rect];


(lib.preloader_10_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.098)").s().p("A0TgGIAAhkMAonAAAIAABkQqGBxqKAAQqIAAqPhxg");
	this.shape.setTransform(130,10.7);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,260,21.5);
p.frameBounds = [rect];


(lib.preloader_8_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["#F77EBB","#F82991"],[0,1],0,17,0,-17).s().p("Ax8CqQhHAAgygyQgygyABhGQgBhFAygyQAygyBHABMAj5AAAQBHgBAyAyQAxAyAABFQAABGgxAyQgyAyhHAAg");
	this.shape.setTransform(130,15);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// graph
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.lf(["#F77EBB","#F82991"],[0,1],0,-25,0,25).s().p("AyvD5QhTABg6g7Qg6g7AAhTIAAhiQAAhTA6g6QA6g6BTAAMAlfAAAQBTAAA6A6QA6A6ABBTIAABiQgBBTg6A7Qg6A7hTgBg");
	this.shape_1.setTransform(130,15);

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-10,-10,280,50);
p.frameBounds = [rect];


(lib.preloader_7_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["#66CCFF","#6699FF","#66CCFF"],[0,0.494,1],20,15,20,-15).s().p("A0TCVIAAkqMAonAAAIAAEqg");
	this.shape.setTransform(130,15);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,260,30);
p.frameBounds = [rect];


(lib.preloader_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("A3bXcMAAAgu3MAu3AAAMAAAAu3g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-150,-150,300,300);
p.frameBounds = [rect];


(lib.preloader_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#F82991").s().p("AgKDkQgUgHgWgOQhZgygrgmQgygsgdgwQgkg5ABg4QAAhRA/glQApgZAxAAQA5AAAnAZQAcAQAVAgQAVggAdgQQAmgZA6AAQAyAAAoAZQBAAlAABRQAAA4gkA5QgdAwgyAsQgrAmhZAyQgWAOgTAHQgHACgFAAQgFAAgFgCg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-30,-23,60,46.1);
p.frameBounds = [rect];


(lib.preloader_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#F77EBB").s().p("EhduAu4MAAAhdvMC7dAAAMAAABdvg");
	this.shape.setTransform(400,300);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.orientation_lock_10_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AhFAtIEQAAQAAjMiRiRQiPiRjPAAQiqAAiABjIk1k0QEBjiFeAAQGAAAEQERQEQERABF/IEHAAInmNIg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-88.5,180,177.1);
p.frameBounds = [rect];


(lib.orientation_lock_8_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#333333").s().p("AhTBUQgkgjABgxQgBgxAkgiQAjgjAwAAQAyAAAiAjQAjAiAAAxQAAAxgjAjQgiAjgyAAQgwAAgjgjg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-12,-12,24,24);
p.frameBounds = [rect];


(lib.orientation_lock_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#333333").s().p("AkgA8QgaAAgRgSQgSgRAAgZQAAgYASgRQARgSAaAAIJBAAQAZAAASASQASARAAAYQAAAZgSARQgSASgZAAg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-35,-6,70,12);
p.frameBounds = [rect];


(lib.orientation_lock_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#333333").s().p("AiwCwQhIhJgBhnQAAgWAFgWQAMhLA4g5QA5g4BLgMQAQgEASAAIAKgBIAOABQBeAEBEBEQBKBKAABmQAABnhKBJQhJBKhnAAQhmAAhKhKgAgKikQg+ADgsAtQgxAxAABDQAAATAEASQAJAuAkAiQAxAxBDAAQBEAAAxgxQAxgxAAhEQAAhDgxgxQgigkgugJQgLgDgMAAIgOgBIgKABg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-25,-25,50,50);
p.frameBounds = [rect];


(lib.orientation_lock_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("A1FbVMAAAg2pMAqLAAAMAAAA2pg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-135,-175,270,350);
p.frameBounds = [rect];


(lib.orientation_lock_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("EgRzAnEQiVgBhphpQhqhpAAiVMAAAhC3QAAiVBqhpQBphpCVgBMAjnAAAQCVABBpBpQBqBpAACVMAAABC3QAACVhqBpQhpBpiVABg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-150,-250,300,500);
p.frameBounds = [rect];


(lib.make7_8 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.make7_8_img();
	this.instance.setTransform(-180,-78.3);

	this.instance_1 = new lib.make7_7_img();
	this.instance_1.setTransform(-193.9,-77.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-193.9,-78.3,387.9,156.6);
p.frameBounds = [rect];


(lib.make5_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.make5_1_img();
	this.instance.setTransform(-215,-149.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-215,-149.5,430,299);
p.frameBounds = [rect];


(lib.instruction_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.text = new cjs.Text("text", "100px 'Arial'");
	this.text.lineHeight = 114;
	this.text.lineWidth = 317;
	this.text.setTransform(-158.4,-55.8);

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-160.4,-57.8,321,115.8);
p.frameBounds = [rect];


(lib.instruction_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFCCFF").s().p("EhduAu4MAAAhdvMC7dAAAMAAABdvg");
	this.shape.setTransform(400,300);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.title_filter_body_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.title_filter_en_img();
	this.instance.setTransform(-100,-20);

	this.instance_1 = new lib.title_filter_ru_img();
	this.instance_1.setTransform(-100,-20);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-100,-20,200,40);
p.frameBounds = [rect, rect];


(lib.title_filter_body_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.title_filter_3_en_img();
	this.instance.setTransform(1,1,0.95,0.95);

	this.instance_1 = new lib.title_filter_3_ru_img();
	this.instance_1.setTransform(1,1,0.95,0.95);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(1,1,228,38);
p.frameBounds = [rect, rect];


(lib.title_filter_body_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.title_filter_2_en_img();

	this.instance_1 = new lib.title_filter_2_ru_img();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,240,40);
p.frameBounds = [rect, rect];


(lib.title_filter_body_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.title_filter_1_en_img();
	this.instance.setTransform(1,1,0.95,0.95);

	this.instance_1 = new lib.title_filter_1_ru_img();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(1,1,228,38);
p.frameBounds = [rect, new cjs.Rectangle(0,0,240,40)];


(lib.title_filter_body_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.title_filter_0_en_img();
	this.instance.setTransform(1,1,0.95,0.95);

	this.instance_1 = new lib.title_filter_0_ru_img();
	this.instance_1.setTransform(1,1,0.95,0.95);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(1,1,228,38);
p.frameBounds = [rect, rect];


(lib.shadows28 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.shadows28_img();
	this.instance.setTransform(-58.5,-50.3,0.78,0.78);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-58.5,-50.3,117,100.6);
p.frameBounds = [rect];


(lib.shadows24 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.shadows24_img();
	this.instance.setTransform(-58.5,-50.3,0.78,0.78);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-58.5,-50.3,117,100.6);
p.frameBounds = [rect];


(lib.shadows15 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.shadows15_img();
	this.instance.setTransform(-58.5,-50.3,0.78,0.78);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-58.5,-50.3,117,100.6);
p.frameBounds = [rect];


(lib.shadows12 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.shadows12_img();
	this.instance.setTransform(-58.5,-50.3,0.78,0.78);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-58.5,-50.3,117,100.6);
p.frameBounds = [rect];


(lib.shadows6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.shadows6_img();
	this.instance.setTransform(-58.5,-50.3,0.78,0.78);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-58.5,-50.3,117,100.6);
p.frameBounds = [rect];


(lib.shadows5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.shadows5_img();
	this.instance.setTransform(-58.5,-50.3,0.78,0.78);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-58.5,-50.3,117,100.6);
p.frameBounds = [rect];


(lib.shadows1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.shadows1_img();
	this.instance.setTransform(-58.5,-50.3,0.78,0.78);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-58.5,-50.3,117,100.6);
p.frameBounds = [rect];


(lib.semicircular_arrow_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.semicircular_arrow_1_img();
	this.instance.setTransform(-120,-90);

	this.instance_1 = new lib.semicircular_arrow_2_img();
	this.instance_1.setTransform(-120,-90);

	this.instance_2 = new lib.semicircular_arrow_3_img();
	this.instance_2.setTransform(-120,-90);

	this.instance_3 = new lib.semicircular_arrow_4_img();
	this.instance_3.setTransform(-120,-90);

	this.instance_4 = new lib.semicircular_arrow_5_img();
	this.instance_4.setTransform(-120,-90);

	this.instance_5 = new lib.semicircular_arrow_6_img();
	this.instance_5.setTransform(-120,-90);

	this.instance_6 = new lib.semicircular_arrow_7_img();
	this.instance_6.setTransform(-120,-90);

	this.instance_7 = new lib.semicircular_arrow_8_img();
	this.instance_7.setTransform(-120,-90);

	this.instance_8 = new lib.semicircular_arrow_9_img();
	this.instance_8.setTransform(-120,-90);

	this.instance_9 = new lib.semicircular_arrow_10_img();
	this.instance_9.setTransform(-120,-90);

	this.instance_10 = new lib.semicircular_arrow_11_img();
	this.instance_10.setTransform(-120,-90);

	this.instance_11 = new lib.semicircular_arrow_12_img();
	this.instance_11.setTransform(-120,-90);

	this.instance_12 = new lib.semicircular_arrow_13_img();
	this.instance_12.setTransform(-120,-90);

	this.instance_13 = new lib.semicircular_arrow_14_img();
	this.instance_13.setTransform(-120,-90);

	this.instance_14 = new lib.semicircular_arrow_15_img();
	this.instance_14.setTransform(-120,-90);

	this.instance_15 = new lib.semicircular_arrow_16_img();
	this.instance_15.setTransform(-120,-90);

	this.instance_16 = new lib.semicircular_arrow_17_img();
	this.instance_16.setTransform(-120,-90);

	this.instance_17 = new lib.semicircular_arrow_18_img();
	this.instance_17.setTransform(-120,-90);

	this.instance_18 = new lib.semicircular_arrow_19_img();
	this.instance_18.setTransform(-120,-90);

	this.instance_19 = new lib.semicircular_arrow_20_img();
	this.instance_19.setTransform(-120,-90);

	this.instance_20 = new lib.semicircular_arrow_21_img();
	this.instance_20.setTransform(-120,-90);

	this.instance_21 = new lib.semicircular_arrow_22_img();
	this.instance_21.setTransform(-120,-90);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance_7}]},1).to({state:[{t:this.instance_8}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_10}]},1).to({state:[{t:this.instance_11}]},1).to({state:[{t:this.instance_12}]},1).to({state:[{t:this.instance_12}]},1).to({state:[{t:this.instance_12}]},1).to({state:[{t:this.instance_13}]},1).to({state:[{t:this.instance_14}]},1).to({state:[{t:this.instance_15}]},1).to({state:[{t:this.instance_16}]},1).to({state:[{t:this.instance_17}]},1).to({state:[{t:this.instance_18}]},1).to({state:[{t:this.instance_19}]},1).to({state:[{t:this.instance_20}]},1).to({state:[{t:this.instance_21}]},1).to({state:[]},1).wait(3));

	// bg
	this.instance_22 = new lib.semicircular_arrow_0_img();
	this.instance_22.setTransform(-120,-90);

	this.timeline.addTween(cjs.Tween.get(this.instance_22).wait(28));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-120,-90,240,180);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.round_arrow_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.round_arrow_1_img();
	this.instance.setTransform(-115,-105);

	this.instance_1 = new lib.round_arrow_2_img();
	this.instance_1.setTransform(-115,-105);

	this.instance_2 = new lib.round_arrow_3_img();
	this.instance_2.setTransform(-115,-105);

	this.instance_3 = new lib.round_arrow_4_img();
	this.instance_3.setTransform(-115,-105);

	this.instance_4 = new lib.round_arrow_5_img();
	this.instance_4.setTransform(-115,-105);

	this.instance_5 = new lib.round_arrow_6_img();
	this.instance_5.setTransform(-115,-105);

	this.instance_6 = new lib.round_arrow_7_img();
	this.instance_6.setTransform(-115,-105);

	this.instance_7 = new lib.round_arrow_8_img();
	this.instance_7.setTransform(-115,-105);

	this.instance_8 = new lib.round_arrow_9_img();
	this.instance_8.setTransform(-115,-105);

	this.instance_9 = new lib.round_arrow_10_img();
	this.instance_9.setTransform(-115,-105);

	this.instance_10 = new lib.round_arrow_11_img();
	this.instance_10.setTransform(-115,-105);

	this.instance_11 = new lib.round_arrow_12_img();
	this.instance_11.setTransform(-115,-105);

	this.instance_12 = new lib.round_arrow_13_img();
	this.instance_12.setTransform(-115,-105);

	this.instance_13 = new lib.round_arrow_14_img();
	this.instance_13.setTransform(-115,-105);

	this.instance_14 = new lib.round_arrow_15_img();
	this.instance_14.setTransform(-115,-105);

	this.instance_15 = new lib.round_arrow_16_img();
	this.instance_15.setTransform(-115,-105);

	this.instance_16 = new lib.round_arrow_17_img();
	this.instance_16.setTransform(-115,-105);

	this.instance_17 = new lib.round_arrow_18_img();
	this.instance_17.setTransform(-115,-105);

	this.instance_18 = new lib.round_arrow_19_img();
	this.instance_18.setTransform(-115,-105);
	this.instance_18._off = true;

	this.instance_19 = new lib.round_arrow_20_img();
	this.instance_19.setTransform(-115,-105);

	this.instance_20 = new lib.round_arrow_21_img();
	this.instance_20.setTransform(-115,-105);

	this.instance_21 = new lib.round_arrow_22_img();
	this.instance_21.setTransform(-115,-105);

	this.instance_22 = new lib.round_arrow_23_img();
	this.instance_22.setTransform(-115,-105);

	this.instance_23 = new lib.round_arrow_24_img();
	this.instance_23.setTransform(-115,-105);

	this.instance_24 = new lib.round_arrow_25_img();
	this.instance_24.setTransform(-115,-105);

	this.instance_25 = new lib.round_arrow_26_img();
	this.instance_25.setTransform(-115,-105);

	this.instance_26 = new lib.round_arrow_27_img();
	this.instance_26.setTransform(-115,-105);

	this.instance_27 = new lib.round_arrow_28_img();
	this.instance_27.setTransform(-115,-105);

	this.instance_28 = new lib.round_arrow_29_img();
	this.instance_28.setTransform(-115,-105);

	this.instance_29 = new lib.round_arrow_30_img();
	this.instance_29.setTransform(-115,-105);

	this.instance_30 = new lib.round_arrow_31_img();
	this.instance_30.setTransform(-115,-105);

	this.instance_31 = new lib.round_arrow_32_img();
	this.instance_31.setTransform(-115,-105);

	this.instance_32 = new lib.round_arrow_33_img();
	this.instance_32.setTransform(-115,-105);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance_7}]},1).to({state:[{t:this.instance_8}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_10}]},1).to({state:[{t:this.instance_11}]},1).to({state:[{t:this.instance_12}]},1).to({state:[{t:this.instance_13}]},1).to({state:[{t:this.instance_14}]},1).to({state:[{t:this.instance_15}]},1).to({state:[{t:this.instance_16}]},1).to({state:[{t:this.instance_17}]},1).to({state:[{t:this.instance_18}]},1).to({state:[{t:this.instance_18}]},1).to({state:[{t:this.instance_18}]},1).to({state:[{t:this.instance_18}]},1).to({state:[{t:this.instance_19}]},1).to({state:[{t:this.instance_20}]},1).to({state:[{t:this.instance_21}]},1).to({state:[{t:this.instance_22}]},1).to({state:[{t:this.instance_23}]},1).to({state:[{t:this.instance_24}]},1).to({state:[{t:this.instance_25}]},1).to({state:[{t:this.instance_26}]},1).to({state:[{t:this.instance_27}]},1).to({state:[{t:this.instance_28}]},1).to({state:[{t:this.instance_29}]},1).to({state:[{t:this.instance_30}]},1).to({state:[{t:this.instance_31}]},1).to({state:[{t:this.instance_32}]},1).to({state:[]},1).wait(3));
	this.timeline.addTween(cjs.Tween.get(this.instance_18).wait(19).to({_off:false},0).wait(3).to({_off:true},1).wait(17));

	// bg
	this.instance_33 = new lib.round_arrow_0_img();
	this.instance_33.setTransform(-115,-105);

	this.timeline.addTween(cjs.Tween.get(this.instance_33).wait(40));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-115,-105,230,210);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.rouge11 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.rouge11_img();
	this.instance.setTransform(-47.1,-54,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-47.1,-54,94.3,108);
p.frameBounds = [rect];


(lib.rouge8 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.rouge8_img();
	this.instance.setTransform(-47.1,-54,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-47.1,-54,94.3,108);
p.frameBounds = [rect];


(lib.podvodka1_4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.podvodka1_4_img();
	this.instance.setTransform(-19.5,-128);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-19.5,-128,38,256);
p.frameBounds = [rect];


(lib.podvodka1_3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.podvodka1_3_img();
	this.instance.setTransform(-19.5,-128);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-19.5,-128,40,256);
p.frameBounds = [rect];


(lib.podvodka1_2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.podvodka1_2_img();
	this.instance.setTransform(-19.5,-128);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-19.5,-128,39,256);
p.frameBounds = [rect];


(lib.podvodka1_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.podvodka1_1_img();
	this.instance.setTransform(-25,-62);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-25,-62,50,124);
p.frameBounds = [rect];


(lib.podlogka0 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.podlogka_img();
	this.instance.setTransform(-75,-225);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-75,-225,150,450);
p.frameBounds = [rect];


(lib.podlogka = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.podlogka_img();
	this.instance.setTransform(-385.9,-225);

	this.instance_1 = new lib.podlogka_img();
	this.instance_1.setTransform(236,-225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-385.9,-225,772,450);
p.frameBounds = [rect];


(lib.pencil9 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pencil9_img();
	this.instance.setTransform(-12.5,-100);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-12.5,-100,26,200);
p.frameBounds = [rect];


(lib.pencil8 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pencil8_img();
	this.instance.setTransform(-13,-100);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-13,-100,26,200);
p.frameBounds = [rect];


(lib.pencil7 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pencil7_img();
	this.instance.setTransform(-13,-100);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-13,-100,25,200);
p.frameBounds = [rect];


(lib.pencil6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pencil6_img();
	this.instance.setTransform(-12.5,-100);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-12.5,-100,25,200);
p.frameBounds = [rect];


(lib.pencil5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pencil5_img();
	this.instance.setTransform(-13,-100);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-13,-100,25,200);
p.frameBounds = [rect];


(lib.pencil4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pencil4_img();
	this.instance.setTransform(-12.5,-100);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-12.5,-100,25,200);
p.frameBounds = [rect];


(lib.pencil3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pencil3_img();
	this.instance.setTransform(-12.5,-100);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-12.5,-100,25,200);
p.frameBounds = [rect];


(lib.pencil2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pencil2_img();
	this.instance.setTransform(-13,-100);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-13,-100,26,200);
p.frameBounds = [rect];


(lib.pencil1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pencil1_img();
	this.instance.setTransform(-12.5,-100);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-12.5,-100,25,200);
p.frameBounds = [rect];


(lib.object_20_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzO2IAA9rIPnAAIAAdrg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-95,100,190);
p.frameBounds = [rect];


(lib.object_18_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Ao0I1QjrjqAAlLQAAlKDrjrQDqjpFKgBQFLABDqDpQDrDrAAFKQAAFLjrDqQjqDrlLAAQlKAAjqjrg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect];


(lib.object_16_7_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Aq7K8IAA13IV3AAIAAV3g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-70,-70,140,140);
p.frameBounds = [rect];


(lib.object_16_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzPnIAA/NIPnAAIAAfNg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-100,100,200);
p.frameBounds = [rect];


(lib.object_16_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmOR+MAAAgj7IMdAAMAAAAj7g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-115,80,230);
p.frameBounds = [rect];


(lib.object_15_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Ap7J8QkIkHAAl1QAAl0EIkHQEHkIF0AAQF1AAEHEIQEIEHAAF0QAAF1kIEHQkHEIl1AAQl0AAkHkIg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-90,180,180);
p.frameBounds = [rect];


(lib.object_15_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("A42Y3QqTqUAAujQAAuiKTqUQKTqTOjAAQOjAAKTKTQKUKUAAOiQAAOjqUKUQqTKTujAAQujAAqTqTg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-225,-225,450.1,450);
p.frameBounds = [rect];


(lib.object_14_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnBO2IAA9rIOCAAIAAdrg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-95,90,190);
p.frameBounds = [rect];


(lib.object_14_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ArsLtIAA3ZIXZAAIAAXZg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-75,-75,150,150);
p.frameBounds = [rect];


(lib.object_13_7_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzPnIAA/NIPnAAIAAfNg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-100,100,200);
p.frameBounds = [rect];


(lib.object_13_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnBO2IAA9rIODAAIAAdrg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-95,90,190);
p.frameBounds = [rect];


(lib.object_13_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Ap7J8QkIkHAAl1QAAl0EIkHQEHkIF0AAQF1AAEHEIQEIEHAAF0QAAF1kIEHQkHEIl1AAQl0AAkHkIg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-90,180,180);
p.frameBounds = [rect];


(lib.object_12_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnBO2IAA9rIODAAIAAdrg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-95,90,190);
p.frameBounds = [rect];


(lib.object_12_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmOR+MAAAgj7IMdAAMAAAAj7g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-115,80,230);
p.frameBounds = [rect];


(lib.object_11_7_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmOR+MAAAgj7IMdAAMAAAAj7g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-115,80,230);
p.frameBounds = [rect];


(lib.object_11_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmOR+MAAAgj7IMdAAMAAAAj7g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-115,80,230);
p.frameBounds = [rect];


(lib.object_11_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnBO2IAA9rIODAAIAAdrg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-95,90,190);
p.frameBounds = [rect];


(lib.object_10_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmOR+MAAAgj7IMdAAMAAAAj7g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-115,80,230);
p.frameBounds = [rect];


(lib.object_10_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("A7mbnQrdrbAAwMQAAwKLdrcQLcrdQKAAQQLAALcLdQLcLcABQKQgBQMrcLbQrcLcwLABQwKgBrcrcg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-250,-250,500,500);
p.frameBounds = [rect];


(lib.object_10_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmOR+MAAAgj7IMdAAMAAAAj7g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-115,80,230);
p.frameBounds = [rect];


(lib.object_9_7_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmOR+MAAAgj7IMdAAMAAAAj7g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-115,80,230);
p.frameBounds = [rect];


(lib.object_9_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnBR+MAAAgj7IODAAMAAAAj7g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-115,90,230);
p.frameBounds = [rect];


(lib.object_9_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmOR+MAAAgj7IMdAAMAAAAj7g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-115,80,230);
p.frameBounds = [rect];


(lib.object_9_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmOR+MAAAgj7IMdAAMAAAAj7g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-115,80,230);
p.frameBounds = [rect];


(lib.object_8_7_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("A+XeYQslslgBxzQABxxMlsmQMmslRxgBQRzABMlMlQMlMmABRxQgBRzslMlQslMmxzAAQxxAAsmsmg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-275,-275,550,550);
p.frameBounds = [rect];


(lib.object_8_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmOR+MAAAgj7IMdAAMAAAAj7g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-115,80,230);
p.frameBounds = [rect];


(lib.object_8_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("A7mbnQrdrcAAwLQAAwKLdrcQLcrdQKAAQQMAALbLdQLcLcABQKQgBQLrcLcQrbLcwMABQwKgBrcrcg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-250,-250,500,500);
p.frameBounds = [rect];


(lib.object_8_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmOR+MAAAgj7IMdAAMAAAAj7g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-115,80,230);
p.frameBounds = [rect];


(lib.object_7_7_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Aq7K8IAA13IV3AAIAAV3g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-70,-70,140,140);
p.frameBounds = [rect];


(lib.object_7_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ArsLtIAA3ZIXZAAIAAXZg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-75,-75,150,150);
p.frameBounds = [rect];


(lib.object_7_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmOR+MAAAgj7IMdAAMAAAAj7g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-115,80,230);
p.frameBounds = [rect];


(lib.object_7_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnBR+MAAAgj7IODAAMAAAAj7g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-115,90,230);
p.frameBounds = [rect];


(lib.object_7_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ArsLtIAA3ZIXZAAIAAXZg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-75,-75,150,150);
p.frameBounds = [rect];


(lib.object_7_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmnGoQiwiwAAj4QAAj3CwiwQCwiwD3AAQD4AACwCwQCwCwAAD3QAAD4iwCwQiwCwj4AAQj3AAiwiwg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.object_6_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmOR+MAAAgj7IMdAAMAAAAj7g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-115,80,230);
p.frameBounds = [rect];


(lib.object_6_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("EgqLAqMMAAAhUXMBUXAAAMAAABUXg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-270,-270,540,540);
p.frameBounds = [rect];


(lib.object_6_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("A2FWFQpJpJAAs8QAAs7JJpKQJKpJM7AAQM7AAJKJJQJKJKAAM7QAAM8pKJJQpKJKs7AAQs7AApKpKg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-200,400,400);
p.frameBounds = [rect];


(lib.object_6_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("A7mbnQrcrcgBwLQABwKLcrcQLcrcQKgBQQLABLcLcQLcLcABQKQgBQLrcLcQrcLdwLAAQwKAArcrdg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-250,-250,500,500);
p.frameBounds = [rect];


(lib.object_5_7_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Aq7K8IAA13IV3AAIAAV3g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-70,-70,140,140);
p.frameBounds = [rect];


(lib.object_5_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApYJZQj4j6AAlfQAAleD4j6QD6j4FeAAQFfAAD6D4QD4D6AAFeQAAFfj4D6Qj6D4lfAAQleAAj6j4g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-85,-85,170,170);
p.frameBounds = [rect];


(lib.object_5_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("A7mbnQrcrbgBwMQABwKLcrcQLcrcQKgBQQMABLbLcQLdLcAAQKQAAQMrdLbQrbLdwMAAQwKAArcrdg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-250,-250,500,500);
p.frameBounds = [rect];


(lib.object_5_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnaO1IAA9pIO1AAIAAdpg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-47.5,-95,95,190);
p.frameBounds = [rect];


(lib.object_5_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Aq7K8IAA13IV3AAIAAV3g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-70,-70,140,140);
p.frameBounds = [rect];


(lib.object_5_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AqiKjIAA1FIVFAAIAAVFg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-67.5,-67.5,135,135);
p.frameBounds = [rect];


(lib.object_5_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ArsKjIAA1FIXZAAIAAVFg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-75,-67.5,150,135);
p.frameBounds = [rect];


(lib.object_4_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Aq7K8IAA13IV3AAIAAV3g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-70,-70,140,140);
p.frameBounds = [rect];


(lib.object_4_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("A7mbnQrcrcgBwLQABwKLcrcQLcrdQKAAQQLAALcLdQLcLcABQKQgBQLrcLcQrcLcwLABQwKgBrcrcg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-250,-250,500,500);
p.frameBounds = [rect];


(lib.object_3_7_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Aq6K8IAA13IV1AAIAAV3g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-69.9,-70,140,140);
p.frameBounds = [rect];


(lib.object_3_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Aq7K8IAA13IV3AAIAAV3g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-70,-70,140,140);
p.frameBounds = [rect];


(lib.object_3_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Ap8J8Qj/j/gHlnIgBgWQABl0EGkHQEIkIF0AAIAWABQFmAHEAEAQEHEHABF0QgBF1kHEHQkIEHl0ABQl0gBkIkHg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-90,180,180);
p.frameBounds = [rect];


(lib.object_3_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Aq7K8IAA13IV3AAIAAV3g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-70,-70,140,140);
p.frameBounds = [rect];


(lib.object_3_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmORLMAAAgiVIMdAAMAAAAiVg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-110,80,220);
p.frameBounds = [rect];


(lib.object_3_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmORLMAAAgiVIMdAAMAAAAiVg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-110,80,220);
p.frameBounds = [rect];


(lib.object_2_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("A5ZZaQqiqiAAu4QAAu4KiqhQKhqiO4AAQO4AAKiKiQKiKhAAO4QAAO4qiKiQqiKiu4AAQu4AAqhqig");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-230,-230,460,460);
p.frameBounds = [rect];


(lib.object_2_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("EgnDAakMAAAg1HMBOHAAAMAAAA1Hg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-250,-170,500,340);
p.frameBounds = [rect];


(lib.object_2_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Egn0AbVMAAAg2pMBPpAAAMAAAA2pg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-255,-175,510,350);
p.frameBounds = [rect];


(lib.object_1_7_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AldRLMAAAgiVIK7AAMAAAAiVg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-35,-110,70,220);
p.frameBounds = [rect];


(lib.object_1_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApYJZQj4j6AAlfQAAlfD4j5QD6j5FeABQFggBD5D5QD5D5gBFfQABFfj5D6Qj5D4lgAAQleAAj6j4g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-85,-85,170,170);
p.frameBounds = [rect];


(lib.object_1_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Aq7K8IAA13IV3AAIAAV3g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-70,-70,140,140);
p.frameBounds = [rect];


(lib.object_1_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ArUKjIAA1FIWpAAIAAVFg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-72.5,-67.5,145,135);
p.frameBounds = [rect];


(lib.object_1_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Ao1I1QjpjqgBlLQABlKDpjqQDrjrFKAAQFLAADqDrQDrDqAAFKQAAFLjrDqQjqDrlLAAQlKAAjrjrg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect];


(lib.object_1_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmORLMAAAgiVIMdAAMAAAAiVg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-110,80,220);
p.frameBounds = [rect];


(lib.object_1_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmORLMAAAgiVIMdAAMAAAAiVg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-110,80,220);
p.frameBounds = [rect];


(lib.make7_10 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.make7_10_img();
	this.instance.setTransform(-205,-62.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-205,-62.5,410,125);
p.frameBounds = [rect];


(lib.make7_9 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.make7_9_img();
	this.instance.setTransform(-192,-82.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-192,-82.5,384,165);
p.frameBounds = [rect];


(lib.make7_6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.make7_6_img();
	this.instance.setTransform(-146.5,-33);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-146.5,-33,293,66);
p.frameBounds = [rect];


(lib.make7_5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.make7_5_img();
	this.instance.setTransform(-170,-65.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-170,-65.5,340,131);
p.frameBounds = [rect];


(lib.make7_4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.make7_4_img();
	this.instance.setTransform(-151,-129);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-151,-129,302,258);
p.frameBounds = [rect];


(lib.make7_3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.make7_3_img();
	this.instance.setTransform(-130.5,-115.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-130.5,-115.5,261,231);
p.frameBounds = [rect];


(lib.make7_2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.make7_2_img();
	this.instance.setTransform(-132.5,-136);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-132.5,-136,265,272);
p.frameBounds = [rect];


(lib.make7_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.make7_1_img();
	this.instance.setTransform(-176.5,-142.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-176.5,-142.5,353,285);
p.frameBounds = [rect];


(lib.make6_7 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.make6_7_img();
	this.instance.setTransform(-151,-140);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-151,-140,302,280);
p.frameBounds = [rect];


(lib.make6_6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.make6_6_img();
	this.instance.setTransform(-210.5,-165.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-210.5,-165.5,421,331);
p.frameBounds = [rect];


(lib.make6_5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.make6_5_img();
	this.instance.setTransform(-176,-141.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-176,-141.5,352,283);
p.frameBounds = [rect];


(lib.make6_4_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.make6_4_1_img();
	this.instance.setTransform(-225,-158);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-225,-158,450,316);
p.frameBounds = [rect];


(lib.make6_4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.make6_4_img();
	this.instance.setTransform(-225,-158);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-225,-158,450,316);
p.frameBounds = [rect];


(lib.make6_3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.make6_3_img();
	this.instance.setTransform(-100,-99);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-100,-99,200,198);
p.frameBounds = [rect];


(lib.make6_2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.make6_2_img();
	this.instance.setTransform(-354,-148);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-354,-148,708,296);
p.frameBounds = [rect];


(lib.make6_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.make6_1_img();
	this.instance.setTransform(-221.5,-186.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-221.5,-186.5,443,373);
p.frameBounds = [rect];


(lib.make5_7 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.make5_7_img();
	this.instance.setTransform(-205,-62.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-205,-62.5,410,125);
p.frameBounds = [rect];


(lib.make5_6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.make5_6_img();
	this.instance.setTransform(-187,-72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-187,-72,374,144);
p.frameBounds = [rect];


(lib.make5_5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.make5_5_img();
	this.instance.setTransform(-220,-102.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-220,-102.5,440,205);
p.frameBounds = [rect];


(lib.make5_4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.make5_4_img();
	this.instance.setTransform(-153.5,-42.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-153.5,-42.5,307,85);
p.frameBounds = [rect];


(lib.make5_3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.make5_3_img();
	this.instance.setTransform(-179.5,-89);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-179.5,-89,359,178);
p.frameBounds = [rect];


(lib.make5_2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.make5_2_img();
	this.instance.setTransform(-184,-176);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-184,-176,368,352);
p.frameBounds = [rect];


(lib.make4_7 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.make4_7_img();
	this.instance.setTransform(-24,-62.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-24,-62.5,229,114);
p.frameBounds = [rect];


(lib.make4_6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.make4_6_img();
	this.instance.setTransform(-205,-62.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-205,-62.5,410,125);
p.frameBounds = [rect];


(lib.make4_5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.make4_5_img();
	this.instance.setTransform(-175.5,-45);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-175.5,-45,351,90);
p.frameBounds = [rect];


(lib.make4_4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.make4_4_img();
	this.instance.setTransform(-138,-101);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-138,-101,276,202);
p.frameBounds = [rect];


(lib.make4_3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.make4_3_img();
	this.instance.setTransform(-108,-56.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-108,-56.5,216,113);
p.frameBounds = [rect];


(lib.make4_2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.make4_2_img();
	this.instance.setTransform(-155.5,-112);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-155.5,-112,311,224);
p.frameBounds = [rect];


(lib.make4_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.make4_1_img();
	this.instance.setTransform(-189,-151);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-189,-151,378,302);
p.frameBounds = [rect];


(lib.make3_9 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.make3_9_img();
	this.instance.setTransform(-171.5,-61.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-171.5,-61.5,343,123);
p.frameBounds = [rect];


(lib.make3_8 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.make3_8_img();
	this.instance.setTransform(-220,-127.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-220,-127.5,440,255);
p.frameBounds = [rect];


(lib.make3_7 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.make3_7_img();
	this.instance.setTransform(-84,-63);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-84,-63,168,126);
p.frameBounds = [rect];


(lib.make3_6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.make3_6_img();
	this.instance.setTransform(-154,-63.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-154,-63.5,308,127);
p.frameBounds = [rect];


(lib.make3_5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.make3_5_img();
	this.instance.setTransform(-161.5,-75);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-161.5,-75,323,150);
p.frameBounds = [rect];


(lib.make3_4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.make3_4_img();
	this.instance.setTransform(-146.5,-132);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-146.5,-132,293,264);
p.frameBounds = [rect];


(lib.make3_3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.make3_3_img();
	this.instance.setTransform(-155.5,-132);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-155.5,-132,311,264);
p.frameBounds = [rect];


(lib.make3_2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.make3_2_img();
	this.instance.setTransform(-260,-112);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-260,-112,520,224);
p.frameBounds = [rect];


(lib.make3_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.make3_1_img();
	this.instance.setTransform(-446.5,-149.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-446.5,-149.5,893,299);
p.frameBounds = [rect];


(lib.make2_7 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.make2_7_img();
	this.instance.setTransform(-98,-57);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-98,-57,196,114);
p.frameBounds = [rect];


(lib.make2_6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.make2_6_img();
	this.instance.setTransform(-205,-62.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-205,-62.5,410,125);
p.frameBounds = [rect];


(lib.make2_5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.make2_5_img();
	this.instance.setTransform(-175.5,-45);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-175.5,-45,351,90);
p.frameBounds = [rect];


(lib.make2_4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.make2_4_img();
	this.instance.setTransform(-148.5,-50);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-148.5,-50,297,100);
p.frameBounds = [rect];


(lib.make2_3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.make2_3_img();
	this.instance.setTransform(-205,-96);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-205,-96,414,170);
p.frameBounds = [rect];


(lib.make2_2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.make2_2_img();
	this.instance.setTransform(-197,-124.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-197,-124.5,394,231);
p.frameBounds = [rect];


(lib.make2_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.make2_1_img();
	this.instance.setTransform(-244,-144.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-244,-144.5,488,289);
p.frameBounds = [rect];


(lib.make1_9 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.make1_9_img();
	this.instance.setTransform(-94,-57);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-94,-57,188,114);
p.frameBounds = [rect];


(lib.make1_8 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.make1_8_img();
	this.instance.setTransform(-205,-62.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-205,-62.5,410,125);
p.frameBounds = [rect];


(lib.make1_7 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.make1_7_img();
	this.instance.setTransform(-175.5,-45);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-175.5,-45,351,90);
p.frameBounds = [rect];


(lib.make1_6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.make1_6_img();
	this.instance.setTransform(-238,-155);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-238,-155,476,310);
p.frameBounds = [rect];


(lib.make1_5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.make1_5_img();
	this.instance.setTransform(-53.5,-56);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-53.5,-56,107,112);
p.frameBounds = [rect];


(lib.make1_4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.make1_4_img();
	this.instance.setTransform(-27.5,-29);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-27.5,-29,55,58);
p.frameBounds = [rect];


(lib.make1_3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.make1_3_img();
	this.instance.setTransform(-146.5,-40);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-146.5,-40,293,80);
p.frameBounds = [rect];


(lib.make1_2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.make1_2_img();
	this.instance.setTransform(-200,-88.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-88.5,400,177);
p.frameBounds = [rect];


(lib.make1_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.make1_1_img();
	this.instance.setTransform(-195.5,-103);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-195.5,-103,391,206);
p.frameBounds = [rect];


(lib.lower_shadow_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.lower_shadow_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,1200,200);
p.frameBounds = [rect];


(lib.location_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.location_0_6_img();
	this.instance.setTransform(-93,-128.5);

	this.instance_1 = new lib.location_1_6_img();
	this.instance_1.setTransform(-93,-128.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

	// shadow
	this.instance_2 = new lib.location_shadow_img();
	this.instance_2.setTransform(-107,-132.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(2));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AxkvKIQnnxIQUFVMACOAm0MggzABug");
	this.shape.setTransform(1,-0.1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(2));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-111.5,-147,225.2,293.8);
p.frameBounds = [rect, rect];


(lib.location_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.location_0_5_img();
	this.instance.setTransform(-93,-128.5);

	this.instance_1 = new lib.location_1_5_img();
	this.instance_1.setTransform(-93,-128.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

	// shadow
	this.instance_2 = new lib.location_shadow_img();
	this.instance_2.setTransform(-107,-132.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(2));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AxkvKIQnnxIQUFVMACOAm0MggzABug");
	this.shape.setTransform(1,-0.1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(2));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-111.5,-147,225.2,293.8);
p.frameBounds = [rect, rect];


(lib.location_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.location_0_4_img();
	this.instance.setTransform(-93,-128.5);

	this.instance_1 = new lib.location_1_4_img();
	this.instance_1.setTransform(-93,-128.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

	// shadow
	this.instance_2 = new lib.location_shadow_img();
	this.instance_2.setTransform(-107,-132.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(2));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AxkvKIQnnxIQUFVMACOAm0MggzABug");
	this.shape.setTransform(1,-0.1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(2));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-111.5,-147,225.2,293.8);
p.frameBounds = [rect, rect];


(lib.location_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.location_0_3_img();
	this.instance.setTransform(-93,-128.5);

	this.instance_1 = new lib.location_1_3_img();
	this.instance_1.setTransform(-93,-128.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

	// shadow
	this.instance_2 = new lib.location_shadow_img();
	this.instance_2.setTransform(-107,-132.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(2));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AxkvKIQnnxIQUFVMACOAm0MggzABug");
	this.shape.setTransform(1,-0.1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(2));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-111.5,-147,225.2,293.8);
p.frameBounds = [rect, rect];


(lib.location_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.location_0_2_img();
	this.instance.setTransform(-93,-128.5);

	this.instance_1 = new lib.location_1_2_img();
	this.instance_1.setTransform(-93,-128.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

	// shadow
	this.instance_2 = new lib.location_shadow_img();
	this.instance_2.setTransform(-107,-132.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(2));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AxkvKIQnnxIQUFVMACOAm0MggzABug");
	this.shape.setTransform(1,-0.1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(2));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-111.5,-147,225.2,293.8);
p.frameBounds = [rect, rect];


(lib.location_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.location_0_1_img();
	this.instance.setTransform(-93,-128.5);

	this.instance_1 = new lib.location_1_1_img();
	this.instance_1.setTransform(-93,-128.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

	// shadow
	this.instance_2 = new lib.location_shadow_img();
	this.instance_2.setTransform(-107,-132.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(2));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AxkvKIQnnxIQUFVMACOAm0MggzABug");
	this.shape.setTransform(1,-0.1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(2));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-111.5,-147,225.2,293.8);
p.frameBounds = [rect, rect];


(lib.kist2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.kist2_img();
	this.instance.setTransform(-70,-220.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-70,-220.5,140,441);
p.frameBounds = [rect];


(lib.kist1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.kist1_img();
	this.instance.setTransform(-25,-119.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-25,-119.5,50,239);
p.frameBounds = [rect];


(lib.indicator_part_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.indicator_part_4_img();
	this.instance.setTransform(-20,-20);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect];


(lib.indicator_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.indicator_2_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,220,30);
p.frameBounds = [rect];


(lib.indicator_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.indicator_1_img();
	this.instance.setTransform(-140,-40);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-140,-40,280,80);
p.frameBounds = [rect];


(lib.hint_filter_arrow_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.hint_filter_arrow_img();
	this.instance.setTransform(-60,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.hint_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.hint_2_img();
	this.instance.setTransform(-33,-51.1,0.825,0.825);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-33,-51.1,66,102.3);
p.frameBounds = [rect];


(lib.hint_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.hint_1_img();
	this.instance.setTransform(-110,-80);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-110,-80,220,160);
p.frameBounds = [rect];


(lib.heroes_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.select5_img();
	this.instance.setTransform(301,24,1.041,1.041);

	this.instance_1 = new lib.select1_img();
	this.instance_1.setTransform(29,122.3,1.041,1.041,-15);

	this.instance_2 = new lib.select4_img();
	this.instance_2.setTransform(583.3,72.2,1.041,1.041,15);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	// graph
	this.instance_3 = new lib.location_shadow_img();
	this.instance_3.setTransform(16.9,130.2,1.041,1.041,-15);

	this.instance_4 = new lib.location_shadow_img();
	this.instance_4.setTransform(289,29,1.041,1.041);

	this.instance_5 = new lib.location_shadow_img();
	this.instance_5.setTransform(568.3,75.4,1.041,1.041,15);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_5},{t:this.instance_4},{t:this.instance_3}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(16.9,24,767.5,368.7);
p.frameBounds = [rect];


(lib.gubka = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.gubka_img();
	this.instance.setTransform(-100,-106);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-100,-106,200,212);
p.frameBounds = [rect];


(lib.filters_body_open_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.filters_open_img();
	this.instance.setTransform(-45,-25);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-25,90,50);
p.frameBounds = [rect];


(lib.filters_body_exit_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.filters_exit_img();
	this.instance.setTransform(-45,-25);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-25,90,50);
p.frameBounds = [rect];


(lib.filters_bg_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.filters_bg_img();
	this.instance.setTransform(-190,-130);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-190,-130,380,260);
p.frameBounds = [rect];


(lib.eye3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.eyelashes1_img();
	this.instance.setTransform(-115,-117);

	this.instance_1 = new lib.eyelashes2_img();
	this.instance_1.setTransform(-143.1,-74);

	this.instance_2 = new lib.eyelashes3_img();
	this.instance_2.setTransform(-142.6,-6.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},20).to({state:[{t:this.instance_2}]},3).to({state:[{t:this.instance_1}]},3).to({state:[{t:this.instance}]},3).wait(34));

	// Слой 3 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	var mask_graphics_20 = new cjs.Graphics().p("A6QGOIAAhnIgkAAIC1neQOtm0HaAzQO0iWHBCCIG4QxMggdAClg");
	var mask_graphics_26 = new cjs.Graphics().p("A6QGOIAAhnIgkAAIC1neQOtm0HaAzQO0iWHBCCIG4QxMggdAClg");

	this.timeline.addTween(cjs.Tween.get(mask).to({graphics:null,x:0,y:0}).wait(20).to({graphics:mask_graphics_20,x:13.6,y:53.4}).wait(3).to({graphics:null,x:0,y:0}).wait(3).to({graphics:mask_graphics_26,x:13.6,y:53.4}).wait(3).to({graphics:null,x:0,y:0}).wait(34));

	// Слой 1
	this.instance_3 = new lib.eye_img();
	this.instance_3.setTransform(-143.5,-48);

	this.instance_3.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({_off:true},23).wait(3).to({_off:false},0).wait(37));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-143.5,-117,329.5,185);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect=new cjs.Rectangle(-143.5,-74,338.4,142), rect, rect, rect=new cjs.Rectangle(-142.6,-6.6,344,112), rect, rect, rect=new cjs.Rectangle(-143.5,-74,338.4,142), rect, rect, rect=new cjs.Rectangle(-143.5,-117,329.5,185), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.eye2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.eyelashes3_img();
	this.instance.setTransform(-145.5,-8.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-145.5,-8.1,344,112);
p.frameBounds = [rect];


(lib.eye1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.eyelashes1_img();
	this.instance.setTransform(-115,-117);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.eye_img();
	this.instance_1.setTransform(-143.5,-48);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-143.5,-117,329.5,185);
p.frameBounds = [rect];


(lib.checkpoint_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF0000").s().p("AmOPnIAA/NIMdAAIAAfNg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-100,80,200);
p.frameBounds = [rect];


(lib.body_title_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{"en":0,"ru":1,"de":2,"fr":3,"es":4,"pt":5,"tr":6,"ja":7});

	// graph
	this.instance = new lib.title_en_img();
	this.instance.setTransform(-230,-90);

	this.instance_1 = new lib.title_ru_img();
	this.instance_1.setTransform(-230,-90);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},1).wait(1).to({_off:false},0).wait(6));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-230,-90,460,180);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect];


(lib.body_pointer_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.pointer_img();
	this.instance.setTransform(-112,-59);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-112,-59,120,120);
p.frameBounds = [rect];


(lib.body_nav_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.nav_img();
	this.instance.setTransform(-90,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-60,180,120);
p.frameBounds = [rect];


(lib.blesk6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.blesk6_img();
	this.instance.setTransform(-63,-68.4,0.84,0.84);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-63,-68.4,126,136.9);
p.frameBounds = [rect];


(lib.blesk5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.blesk5_img();
	this.instance.setTransform(-63,-68.4,0.84,0.84);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-63,-68.4,126,136.9);
p.frameBounds = [rect];


(lib.blesk4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.blesk4_img();
	this.instance.setTransform(-63,-68.4,0.84,0.84);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-63,-68.4,126,136.9);
p.frameBounds = [rect];


(lib.blesk3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.blesk3_img();
	this.instance.setTransform(-63,-68.4,0.84,0.84);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-63,-68.4,126,136.9);
p.frameBounds = [rect];


(lib.bg_title_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.bg_title_img();
	this.instance.setTransform(-230,-90);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-230,-90,460,180);
p.frameBounds = [rect];


(lib.animation_for_pointer_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.animation_for_pointer_1_img();
	this.instance.setTransform(-90,-90);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-90,180,180);
p.frameBounds = [rect];


(lib.curtain_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.curtain_3_img();
	this.instance.setTransform(-300,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-300,-300,600,600);
p.frameBounds = [rect];


(lib.curtain_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("EhdvAu4MAAAhdvMC7eAAAMAAABdvg");
	this.shape.setTransform(600,300);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,1200,600);
p.frameBounds = [rect];


(lib.curtain_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.curtain_2_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,1200,600);
p.frameBounds = [rect];


(lib.curtain_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.curtain_1_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,1200,600);
p.frameBounds = [rect];


(lib.copyright_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.copyright_img();
	this.instance.setTransform(-250,-150);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-250,-150,500,300);
p.frameBounds = [rect];


(lib.copyright_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.498)").s().p("EhduAu4MAAAhdvMC7dAAAMAAABdvg");
	this.shape.setTransform(400,300);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.radio_button_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.radio_button_0_img();
	this.instance.setTransform(-20,-20,0.222,0.222);

	this.instance_1 = new lib.radio_button_1_img();
	this.instance_1.setTransform(-20,-20,0.222,0.222);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect, rect];


(lib.output_numbers_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// numbers
	this.instance = new lib.output_numbers_0_img();
	this.instance.setTransform(-20,-20);

	this.instance_1 = new lib.output_numbers_1_img();
	this.instance_1.setTransform(-20,-20);

	this.instance_2 = new lib.output_numbers_2_img();
	this.instance_2.setTransform(-20,-20);

	this.instance_3 = new lib.output_numbers_3_img();
	this.instance_3.setTransform(-20,-20);

	this.instance_4 = new lib.output_numbers_4_img();
	this.instance_4.setTransform(-20,-20);

	this.instance_5 = new lib.output_numbers_5_img();
	this.instance_5.setTransform(-20,-20);

	this.instance_6 = new lib.output_numbers_6_img();
	this.instance_6.setTransform(-20,-20);

	this.instance_7 = new lib.output_numbers_7_img();
	this.instance_7.setTransform(-20,-20);

	this.instance_8 = new lib.output_numbers_8_img();
	this.instance_8.setTransform(-20,-20);

	this.instance_9 = new lib.output_numbers_9_img();
	this.instance_9.setTransform(-20,-20);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance_7}]},1).to({state:[{t:this.instance_8}]},1).to({state:[{t:this.instance_9}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.ParticleGravityExplosionMC = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.gravity_explosion_img();
	this.instance.setTransform(-18,-18,0.75,0.75);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-18,-18,36,36);
p.frameBounds = [rect];


(lib.track_move_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.track_move_img();
	this.instance.setTransform(-50,-50);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-50,100,100);
p.frameBounds = [rect];


(lib.sound_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.sound_2_img();
	this.instance.setTransform(-50,-50);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-50,100,100);
p.frameBounds = [rect];


(lib.sound_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.sound_1_img();
	this.instance.setTransform(-60,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.remove_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(2));

	// bg
	this.instance = new lib.remove_1_img();
	this.instance.setTransform(-30,-30,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-30,-30,60,60);
p.frameBounds = [rect, null];


(lib.play_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.play_1_img();
	this.instance.setTransform(-95,-95);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95,-95,190,190);
p.frameBounds = [rect];


(lib.photo_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.photo_1_img();
	this.instance.setTransform(-95,-95);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95,-95,190,190);
p.frameBounds = [rect];


(lib.next_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.next_1_img();
	this.instance.setTransform(-95,-95);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95,-95,190,190);
p.frameBounds = [rect];


(lib.more_games_15_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.more_games_19_img();
	this.instance.setTransform(-0.4,-0.2,0.26,0.26);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-0.4,-0.2,8.1,8);
p.frameBounds = [rect];


(lib.more_games_14_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.more_games_18_img();
	this.instance.setTransform(0,0.1,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0.1,16.6,27.4);
p.frameBounds = [rect];


(lib.more_games_13_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.more_games_17_img();
	this.instance.setTransform(-0.1,-0.1,0.24,0.24);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-0.1,-0.1,23.8,24);
p.frameBounds = [rect];


(lib.more_games_12_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.more_games_1_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,50,50);
p.frameBounds = [rect];


(lib.more_games_11_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.more_games_16_img();
	this.instance.setTransform(2.7,-7.5,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(2.7,-7.5,41.1,43.2);
p.frameBounds = [rect];


(lib.more_games_10_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.more_games_6_img();
	this.instance.setTransform(-69.8,-64.1,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-69.8,-64.1,139.7,128.2);
p.frameBounds = [rect];


(lib.more_games_9_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.more_games_15_img();
	this.instance.setTransform(0,0,0.822,0.822);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,82.2,60);
p.frameBounds = [rect];


(lib.more_games_8_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.more_games_14_img();
	this.instance.setTransform(0.3,0.1,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0.3,0.1,49.7,67.7);
p.frameBounds = [rect];


(lib.more_games_7_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.more_games_13_img();
	this.instance.setTransform(0.1,-0.1,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0.1,-0.1,7.2,7.9);
p.frameBounds = [rect];


(lib.more_games_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.more_games_10_img();
	this.instance.setTransform(0,1.5,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,1.5,133.9,135.4);
p.frameBounds = [rect];


(lib.more_games_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.more_games_9_img();
	this.instance.setTransform(0.1,-0.1,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0.1,-0.1,133.9,114.5);
p.frameBounds = [rect];


(lib.more_games_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.more_games_8_img();
	this.instance.setTransform(-0.1,0,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-0.1,0,134.7,95.1);
p.frameBounds = [rect];


(lib.more_games_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.more_games_7_img();
	this.instance.setTransform(-0.3,0,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-0.3,0,134.7,123.1);
p.frameBounds = [rect];


(lib.logotype_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.logotype_img();
	this.instance.setTransform(-170,-40);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("A4CGPQihABAAigIAAnfQAAigChABMAwFAAAQChgBAACgIAAHfQAACgihgBg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-170,-40,340,80);
p.frameBounds = [rect];


(lib.logo_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.logo_1_img();
	this.instance.setTransform(-110,-40);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("At5GPQhWABg+g+Qg9g9AAhYIAAl5QAAhYA9g9QA+g+BWABIbzAAQBWgBA+A+QA9A9AABYIAAF5QAABYg9A9Qg+A+hWgBg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-110,-40,220,80);
p.frameBounds = [rect];


(lib.instruction_1_mc_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.instruction_1_img();
	this.instance.setTransform(-95,-95);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95,-95,190,190);
p.frameBounds = [rect];


(lib.full_screen_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.full_screen_2_img();
	this.instance.setTransform(-60,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.full_screen_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.full_screen_1_img();
	this.instance.setTransform(-60,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.free_games_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.free_games_2_img();
	this.instance.setTransform(-60,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.free_games_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.free_games_1_img();
	this.instance.setTransform(-60,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.facebook_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.facebook_img();
	this.instance.setTransform(-60,-60,0.667,0.667);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.Cursor = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{"default":0});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF0000").s().p("Aj2D3QhnhnAAiQQAAiPBnhnQBnhnCPAAQCQAABnBnQBnBnAACPQAACQhnBnQhnBniQAAQiPAAhnhng");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-35,-35,70,70);
p.frameBounds = [rect];


(lib.credits_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.credits_1_img();
	this.instance.setTransform(-60,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.bg_small_buttons_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.bg_small_buttons_img();
	this.instance.setTransform(-60,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.bg_large_buttons_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.bg_large_buttons_img();
	this.instance.setTransform(-95,-95);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95,-95,190,190);
p.frameBounds = [rect];


(lib.beam_light_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
		this.mouseChildren = false;
		this.mouseEnabled = false;
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["rgba(255,255,255,0)","rgba(255,255,255,0.298)","rgba(255,255,255,0)"],[0.024,0.494,0.984],-75.1,0,74.9,0).s().p("EgLsAnEMAAAhOHIXZAAMAAABOHg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-75,-250,150,500);
p.frameBounds = [rect];


(lib.banner_play_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.banner_play_2_img();
	this.instance.setTransform(-60,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.banner_play_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.banner_play_1_img();
	this.instance.setTransform(-60,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.again_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.again_1_img();
	this.instance.setTransform(-95,-95);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95,-95,190,190);
p.frameBounds = [rect];


(lib.body_title_antiblocking_ads_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{"en":0,"ru":1,"de":2,"fr":3,"it":4,"es":5,"pt":6,"tr":7,"ja":8,"hi":9,"ar":10,"id":11,"zh":12});

	// graph
	this.instance = new lib.title_antiblocking_ads_en_img();
	this.instance.setTransform(-320,-140);

	this.instance_1 = new lib.title_antiblocking_ads_ru_img();
	this.instance_1.setTransform(-320,-140);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},1).wait(1).to({_off:false},0).wait(11));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-320,-140,640,280);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.antiblocking_ads_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("EhduAu4MAAAhdvMC7dAAAMAAABdvg");
	this.shape.setTransform(400,300,1.017,1.033);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-210,-10,1220,620);
p.frameBounds = [rect];


(lib.text_rewards_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		ищем наиболее подходящий язык
		https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes
		*/
		this.stop();
		this.body_mc.gotoAndStop(0);
		/*
		
		*/
		var label_str = "en";
		var lang_str = window.navigator.language || navigator.userLanguage;
		lang_str = lang_str.split("-")[0].toLowerCase();
		/*
		
		*/
		if ((lang_str == "ru") || (lang_str == "uk") || (lang_str == "be") || (lang_str == "kk") || (lang_str == "uz"))
		{
			label_str = "ru";
		}
		if (lang_str == "de")
		{
			label_str = "de";
		}
		if (lang_str == "fr")
		{
			label_str = "fr";
		}
		if (lang_str == "it")
		{
			label_str = "it";
		}
		if (lang_str == "es")
		{
			label_str = "es";
		}
		if (lang_str == "pt")
		{
			label_str = "pt";
		}
		if (lang_str == "tr")
		{
			label_str = "tr";
		}
		if (lang_str == "ja")
		{
			label_str = "ja";
		}
		if (lang_str == "hi")
		{
			label_str = "hi";
		}
		if (lang_str == "ar")
		{
			label_str = "ar";
		}
		if (lang_str == "id")
		{
			label_str = "id";
		}
		if (lang_str == "zh")
		{
			label_str = "zh";
		}
		/*
		
		*/
		this.body_mc.gotoAndStop(label_str);
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// body
	this.body_mc = new lib.text_rewards_4_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-65,180,130);
p.frameBounds = [rect];


(lib.text_rewards_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.text_rewards_3_mc();
	this.instance.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(49).to({y:-20,alpha:0.672},10).to({y:0,alpha:1},5).wait(80).to({alpha:0.012},15).wait(91));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-65,180,130);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-90,-67,180,130), new cjs.Rectangle(-90,-69,180,130), new cjs.Rectangle(-90,-71,180,130), new cjs.Rectangle(-90,-73,180,130), new cjs.Rectangle(-90,-75,180,130), new cjs.Rectangle(-90,-77,180,130), new cjs.Rectangle(-90,-79,180,130), new cjs.Rectangle(-90,-81,180,130), new cjs.Rectangle(-90,-83,180,130), new cjs.Rectangle(-90,-85,180,130), new cjs.Rectangle(-90,-81,180,130), new cjs.Rectangle(-90,-77,180,130), new cjs.Rectangle(-90,-73,180,130), new cjs.Rectangle(-90,-69,180,130), rect=new cjs.Rectangle(-90,-65,180,130), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.text_rewards_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
		this.mouseChildren = false;
		this.mouseEnabled = false;
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// graph
	this.instance = new lib.text_rewards_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-65,180,130);
p.frameBounds = [rect];


(lib.rewards_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.rewards_3_mc();
	this.instance.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(49).to({alpha:1},10).wait(10).to({alpha:0.012},10).wait(21));

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AinE4QhegDhKgIQgkgEgagZQgcgYgHgkQgLgtgEg8QgCgkAAhHQABhFACglQADg8ALgtQAHgkAcgZQAagYAkgEQBLgIBdgDQA4gBBvAAQBwAAA5ABQBdADBKAIQAkAEAbAYQAbAZAIAkQALAtADA8QACAkAABGQAABHgCAkQgEA8gKAtQgJAkgbAYQgaAZgkAEQhKAIhdADQg5ABhwAAQhvAAg4gBg");

	// animation
	this.instance_1 = new lib.beam_light_0_mc();
	this.instance_1.setTransform(-200.1,0,0.526,0.526,30,0,0,-0.1,0.1);
	this.instance_1._off = true;

	this.instance_1.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(49).to({_off:false},0).to({regX:0,regY:0,scaleX:1,scaleY:1,x:-200},20).to({regX:0.1,regY:-0.1,scaleX:0.53,scaleY:0.53,x:200.1},20).wait(11));

	// bg
	this.instance_2 = new lib.rewards_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(100));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-40,100,80);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.redirect_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// title
	this.instance = new lib.title_redirect_mc();
	this.instance.setTransform(0,150);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(59).to({alpha:0.5},5).to({alpha:1},5).to({alpha:0.5},5).to({alpha:1},5).wait(141));

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AAdedIgdgkIgcAkI9OAAMAAAg85MA7VAAAMAAAA85g");
	mask.setTransform(0,5);

	// image_1
	this.instance_1 = new lib.redirect_4_mc();

	this.instance_1.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(39).to({alpha:0.012},15).to({_off:true},1).wait(149).to({_off:false,scaleX:0.5,scaleY:0.5,x:95,y:95},0).to({scaleX:1,scaleY:1,x:0,y:0,alpha:1},15).wait(1));

	// image_2
	this.instance_2 = new lib.redirect_5_mc();
	this.instance_2._off = true;

	this.instance_2.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(39).to({_off:false},0).wait(55).to({alpha:0.012},15).to({_off:true},1).wait(39).to({_off:false,scaleX:0.5,scaleY:0.5,x:-95,y:-95},0).to({scaleX:1,scaleY:1,x:0,y:0,alpha:1},15).wait(56));

	// image_1
	this.instance_3 = new lib.redirect_4_mc();
	this.instance_3._off = true;

	this.instance_3.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(94).to({_off:false},0).wait(70).to({_off:true},1).wait(55));

	// bg
	this.instance_4 = new lib.redirect_3_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(220));

	// hit
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("EggyAlgMAAAhK/MBBlAAAMAAABK/g");
	this.shape.setTransform(0,30);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(220));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-210,-210,420,480.1);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.preloader_16_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.preloader_13_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(29).to({scaleX:1.25,scaleY:1.25,x:-10},5).to({x:10},10).to({scaleX:1,scaleY:1,x:0},5).wait(41));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-46,-60,96,120);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-50.3,-63,100.8,126), new cjs.Rectangle(-54.5,-66,105.6,132), new cjs.Rectangle(-58.8,-69,110.4,138), new cjs.Rectangle(-63.2,-72,115.2,144), new cjs.Rectangle(-67.5,-75,120,150), new cjs.Rectangle(-65.4,-75,120,150), new cjs.Rectangle(-63.4,-75,120,150), new cjs.Rectangle(-61.4,-75,120,150), new cjs.Rectangle(-59.5,-75,120,150), new cjs.Rectangle(-57.5,-75,120,150), new cjs.Rectangle(-55.5,-75,120,150), new cjs.Rectangle(-53.5,-75,120,150), new cjs.Rectangle(-51.5,-75,120,150), new cjs.Rectangle(-49.5,-75,120,150), new cjs.Rectangle(-47.5,-75,120,150), new cjs.Rectangle(-47.2,-72,115.2,144), new cjs.Rectangle(-47,-69,110.4,138), new cjs.Rectangle(-46.7,-66,105.6,132), new cjs.Rectangle(-46.4,-63,100.8,126), rect=new cjs.Rectangle(-46,-60,96,120), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.preloader_14_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// icon
	this.instance = new lib.preloader_16_mc();
	this.instance.setTransform(8,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.instance_1 = new lib.preloader_15_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-140,-140,284.7,284.7);
p.frameBounds = [rect];


(lib.preloader_12_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.preloader_14_mc();
	this.instance.setTransform(0,0.1,0.462,0.462,0,0,0,0,0.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// shadow
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.098)").s().p("AntHuQjOjNAAkhQAAkgDOjOQAygyA5gmQCph1DZAAQDaAACqB1QA4AmAzAyQDMDOABEgQgBEhjMDNQjODOkhAAQkgAAjNjOg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// bg
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("rgba(255,255,255,0.008)").s().p("Ap7J8QkHkIgBl0QABlzEHkIQBChBBHgxQDbiWEXAAQEYAADbCWQBIAxBBBBQEIEIAAFzQAAF0kIEIQkHEHl1ABQlzgBkIkHg");

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-90,180,180);
p.frameBounds = [rect];


(lib.preloader_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_99 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(99).call(this.frame_99).wait(1));

	// decor
	this.instance = new lib.preloader_18_mc();
	this.instance.setTransform(130,32,0.4,0.4);

	this.instance_1 = new lib.preloader_18_mc();
	this.instance_1.setTransform(130,-2,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(100));

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AAVCVIgVgYIgUAYIxtAAQg7gBgqgrQgrgqgCg8IAAgFQACg8ArgqQAqgrA7gCIRtAAIAUAaIAVgaIRtAAQA7ACArArQAqAqACA8IAAAFQgCA8gqAqQgrArg7ABg");
	mask.setTransform(130,15);

	// shadow
	this.instance_2 = new lib.preloader_10_mc();

	this.instance_2.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(100));

	// animation
	this.instance_3 = new lib.preloader_7_mc();
	this.instance_3.setTransform(0,0,0.003,1);

	this.instance_3.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({scaleX:1},99).wait(1));

	// bg
	this.instance_4 = new lib.preloader_8_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(100));

	// shadow
	this.instance_5 = new lib.preloader_11_mc();
	this.instance_5.setTransform(-20,-20);
	this.instance_5.alpha = 0.102;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(100));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,300,70);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.preloader_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.preloader_2_mc();
	this.instance.setTransform(-525,0);

	this.instance_1 = new lib.preloader_2_mc();
	this.instance_1.setTransform(-455,0);

	this.instance_2 = new lib.preloader_2_mc();
	this.instance_2.setTransform(-385,0);

	this.instance_3 = new lib.preloader_2_mc();
	this.instance_3.setTransform(-315,0);

	this.instance_4 = new lib.preloader_2_mc();
	this.instance_4.setTransform(-245,0);

	this.instance_5 = new lib.preloader_2_mc();
	this.instance_5.setTransform(-105.5,0);

	this.instance_6 = new lib.preloader_2_mc();
	this.instance_6.setTransform(-175,0);

	this.instance_7 = new lib.preloader_2_mc();
	this.instance_7.setTransform(525,0);

	this.instance_8 = new lib.preloader_2_mc();
	this.instance_8.setTransform(455,0);

	this.instance_9 = new lib.preloader_2_mc();
	this.instance_9.setTransform(385,0);

	this.instance_10 = new lib.preloader_2_mc();
	this.instance_10.setTransform(315,0);

	this.instance_11 = new lib.preloader_2_mc();
	this.instance_11.setTransform(245,0);

	this.instance_12 = new lib.preloader_2_mc();
	this.instance_12.setTransform(175,0);

	this.instance_13 = new lib.preloader_2_mc();
	this.instance_13.setTransform(105,0);

	this.instance_14 = new lib.preloader_2_mc();
	this.instance_14.setTransform(35,0);

	this.instance_15 = new lib.preloader_2_mc();
	this.instance_15.setTransform(-35,0);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-555,-23,1110,46.1);
p.frameBounds = [rect];


(lib.preloader_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.preloader_2_mc();
	this.instance.setTransform(-560,0);

	this.instance_1 = new lib.preloader_2_mc();
	this.instance_1.setTransform(-490,0);

	this.instance_2 = new lib.preloader_2_mc();
	this.instance_2.setTransform(-420,0);

	this.instance_3 = new lib.preloader_2_mc();
	this.instance_3.setTransform(-350,0);

	this.instance_4 = new lib.preloader_2_mc();
	this.instance_4.setTransform(-280,0);

	this.instance_5 = new lib.preloader_2_mc();
	this.instance_5.setTransform(-210,0);

	this.instance_6 = new lib.preloader_2_mc();
	this.instance_6.setTransform(-140,0);

	this.instance_7 = new lib.preloader_2_mc();
	this.instance_7.setTransform(-70,0);

	this.instance_8 = new lib.preloader_2_mc();
	this.instance_8.setTransform(560,0);

	this.instance_9 = new lib.preloader_2_mc();
	this.instance_9.setTransform(490,0);

	this.instance_10 = new lib.preloader_2_mc();
	this.instance_10.setTransform(420,0);

	this.instance_11 = new lib.preloader_2_mc();
	this.instance_11.setTransform(350,0);

	this.instance_12 = new lib.preloader_2_mc();
	this.instance_12.setTransform(280,0);

	this.instance_13 = new lib.preloader_2_mc();
	this.instance_13.setTransform(210,0);

	this.instance_14 = new lib.preloader_2_mc();
	this.instance_14.setTransform(140,0);

	this.instance_15 = new lib.preloader_2_mc();
	this.instance_15.setTransform(70,0);

	this.instance_16 = new lib.preloader_2_mc();
	this.instance_16.setTransform(0,0.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_16},{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-590,-23,1180,46.1);
p.frameBounds = [rect];


(lib.preloader_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.preloader_4_mc();
	this.instance.setTransform(400,50);
	this.instance.alpha = 0.199;

	this.instance_1 = new lib.preloader_4_mc();
	this.instance_1.setTransform(400,550);
	this.instance_1.alpha = 0.199;

	this.instance_2 = new lib.preloader_3_mc();
	this.instance_2.setTransform(400,500);
	this.instance_2.alpha = 0.148;

	this.instance_3 = new lib.preloader_3_mc();
	this.instance_3.setTransform(400,100);
	this.instance_3.alpha = 0.148;

	this.instance_4 = new lib.preloader_4_mc();
	this.instance_4.setTransform(400,450);
	this.instance_4.alpha = 0.102;

	this.instance_5 = new lib.preloader_4_mc();
	this.instance_5.setTransform(400,150);
	this.instance_5.alpha = 0.102;

	this.instance_6 = new lib.preloader_3_mc();
	this.instance_6.setTransform(400,400);
	this.instance_6.alpha = 0.051;

	this.instance_7 = new lib.preloader_3_mc();
	this.instance_7.setTransform(400,200);
	this.instance_7.alpha = 0.051;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	// graph
	this.instance_8 = new lib.preloader_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.orientation_lock_7_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.orientation_lock_8_mc();
	this.instance.setTransform(60,0);

	this.instance_1 = new lib.orientation_lock_6_mc();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-35,-12,107,24);
p.frameBounds = [rect];


(lib.title_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		устанавливаем рус. или англ. название
		https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes
		*/
		this.stop();
		this.body_mc.gotoAndStop(0);
		var lang_str = window.navigator.language || navigator.userLanguage;
		lang_str = lang_str.split("-")[0].toLowerCase();
		if ((lang_str == "ru") || (lang_str == "uk") || (lang_str == "be"))
		{
			this.body_mc.gotoAndStop("ru");
		}
		else if (lang_str == "de")
		{
			this.body_mc.gotoAndStop("de");
		}
		else if (lang_str == "fr")
		{
			this.body_mc.gotoAndStop("fr");
		}
		else if (lang_str == "es")
		{
			this.body_mc.gotoAndStop("es");
		}
		else if (lang_str == "pt")
		{
			this.body_mc.gotoAndStop("pt");
		}
		else if (lang_str == "tr")
		{
			this.body_mc.gotoAndStop("tr");
		}
		else if (lang_str == "ja")
		{
			this.body_mc.gotoAndStop("ja");
		}
		else
		{
			this.body_mc.gotoAndStop("en");
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// body
	this.body_mc = new lib.body_title_mc();
	this.body_mc.setTransform(-0.5,-0.5,1,1,0,0,0,-0.5,-0.5);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-230,-90,460,180);
p.frameBounds = [rect];


(lib.title_filter_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		устанавливаем рус. или англ. название
		*/
		this.stop();
		this.body_mc.gotoAndStop(0);
		var lang_str = window.navigator.language || navigator.userLanguage;
		lang_str = lang_str.split("-")[0].toLowerCase();
		if((lang_str == "ru") || (lang_str == "uk") || (lang_str == "be"))
		{
			this.body_mc.gotoAndStop(1);
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// body
	this.body_mc = new lib.title_filter_body_mc();
	this.body_mc.setTransform(0,0,1,1,0,0,0,-0.5,-0.5);
	this.body_mc.alpha = 0.801;

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-99.5,-19.5,200,40);
p.frameBounds = [rect];


(lib.title_filter_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		устанавливаем рус. или англ. название
		*/
		this.stop();
		this.body_mc.gotoAndStop(0);
		var lang_str = window.navigator.language || navigator.userLanguage;
		lang_str = lang_str.split("-")[0].toLowerCase();
		if((lang_str == "ru") || (lang_str == "uk") || (lang_str == "be"))
		{
			this.body_mc.gotoAndStop(1);
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// body
	this.body_mc = new lib.title_filter_body_3_mc();
	this.body_mc.setTransform(0,0,1,1,0,0,0,-0.5,-0.5);
	this.body_mc.alpha = 0.801;

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(1.5,1.5,228,38);
p.frameBounds = [rect];


(lib.title_filter_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		устанавливаем рус. или англ. название
		*/
		this.stop();
		this.body_mc.gotoAndStop(0);
		var lang_str = window.navigator.language || navigator.userLanguage;
		lang_str = lang_str.split("-")[0].toLowerCase();
		if((lang_str == "ru") || (lang_str == "uk") || (lang_str == "be"))
		{
			this.body_mc.gotoAndStop(1);
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// body
	this.body_mc = new lib.title_filter_body_2_mc();
	this.body_mc.setTransform(0,0,1,1,0,0,0,-0.5,-0.5);
	this.body_mc.alpha = 0.801;

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0.5,0.5,240,40);
p.frameBounds = [rect];


(lib.title_filter_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		устанавливаем рус. или англ. название
		*/
		this.stop();
		this.body_mc.gotoAndStop(0);
		var lang_str = window.navigator.language || navigator.userLanguage;
		lang_str = lang_str.split("-")[0].toLowerCase();
		if((lang_str == "ru") || (lang_str == "uk") || (lang_str == "be"))
		{
			this.body_mc.gotoAndStop(1);
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// body
	this.body_mc = new lib.title_filter_body_1_mc();
	this.body_mc.setTransform(0,0,1,1,0,0,0,-0.5,-0.5);
	this.body_mc.alpha = 0.801;

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(1.5,1.5,228,38);
p.frameBounds = [rect];


(lib.title_filter_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		устанавливаем рус. или англ. название
		*/
		this.stop();
		this.body_mc.gotoAndStop(0);
		var lang_str = window.navigator.language || navigator.userLanguage;
		lang_str = lang_str.split("-")[0].toLowerCase();
		if((lang_str == "ru") || (lang_str == "uk") || (lang_str == "be"))
		{
			this.body_mc.gotoAndStop(1);
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// body
	this.body_mc = new lib.title_filter_body_0_mc();
	this.body_mc.setTransform(0,0,1,1,0,0,0,-0.5,-0.5);
	this.body_mc.alpha = 0.801;

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(1.5,1.5,228,38);
p.frameBounds = [rect];


(lib.semicircular_arrow_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// checkpoints
	this.checkpoint_3 = new lib.checkpoint_mc();
	this.checkpoint_3.setTransform(28,-62,1,1,-45);
	this.checkpoint_3.alpha = 0.012;

	this.checkpoint_1 = new lib.checkpoint_mc();
	this.checkpoint_1.setTransform(-100,40,1,1,-45);
	this.checkpoint_1.alpha = 0.012;

	this.checkpoint_2 = new lib.checkpoint_mc();
	this.checkpoint_2.setTransform(-70,-45,1,1,-45);
	this.checkpoint_2.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.checkpoint_2},{t:this.checkpoint_1},{t:this.checkpoint_3}]}).wait(1));

	// graph
	this.instance = new lib.semicircular_arrow_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-199,-161,326,300);
p.frameBounds = [rect];


(lib.round_arrow_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// checkpoints
	this.checkpoint_3 = new lib.checkpoint_mc();
	this.checkpoint_3.setTransform(-20,-80);
	this.checkpoint_3.alpha = 0.012;

	this.checkpoint_1 = new lib.checkpoint_mc();
	this.checkpoint_1.setTransform(-20,80);
	this.checkpoint_1.alpha = 0.012;

	this.checkpoint_2 = new lib.checkpoint_mc();
	this.checkpoint_2.setTransform(-80,0,1,1,-90);
	this.checkpoint_2.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.checkpoint_2},{t:this.checkpoint_1},{t:this.checkpoint_3}]}).wait(1));

	// graph
	this.instance = new lib.round_arrow_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-180,-180,295,360);
p.frameBounds = [rect];


(lib.nav_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("ApAECIiygXQA3jcg3j5ICogIIAokCIUVH0I0JH1g");

	// animation
	this.instance = new lib.beam_light_0_mc();
	this.instance.setTransform(-200,0,1,1,30);

	this.instance.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(39).to({x:200},20).wait(41));

	// graph
	this.instance_1 = new lib.body_nav_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(100));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("Ap7J8QkIkHAAl1QAAl0EIkHQEHkIF0AAQF0AAEIEIQEIEHAAF0QAAF1kIEHQkIEIl0AAQl0AAkHkIg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(100));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-90,180.1,180);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.hint_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.hint_2_mc();
	this.instance.setTransform(-59.6,-12.6,1,1,-55.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:-33.5,x:-36.6,y:-31.6},7).to({rotation:0,x:-0.6,y:-40.6},7).to({rotation:42.2,x:31.4,y:-30.6},8).to({rotation:65.5,x:46.4,y:-15.6},7).to({rotation:42.2,x:31.4,y:-30.6},8).to({rotation:0,x:-0.6,y:-40.6},7).to({rotation:-33.5,x:-36.6,y:-31.6},8).to({rotation:-55.9,x:-59.6,y:-12.6},7).wait(1));

	// graph
	this.instance_1 = new lib.hint_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(60));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-120.5,-80,230.5,160);
p.frameBounds = [rect, new cjs.Rectangle(-116.9,-80,226.9,160), new cjs.Rectangle(-113.3,-80,223.3,160), new cjs.Rectangle(-110,-80,220,160), new cjs.Rectangle(-110,-83.2,220,163.3), new cjs.Rectangle(-110,-86.5,220,166.5), new cjs.Rectangle(-110,-89.5,220,169.6), new cjs.Rectangle(-110,-92.5,220,172.6), new cjs.Rectangle(-110,-93.5,220,173.6), new cjs.Rectangle(-110,-94.2,220,174.2), new cjs.Rectangle(-110,-94.5,220,174.6), new cjs.Rectangle(-110,-94.3,220,174.4), new cjs.Rectangle(-110,-93.9,220,173.9), new cjs.Rectangle(-110,-92.9,220,173), new cjs.Rectangle(-110,-91.7,220,171.8), new cjs.Rectangle(-110,-93.2,220,173.3), new cjs.Rectangle(-110,-94.3,220,174.4), new cjs.Rectangle(-110,-94.9,220,175), new cjs.Rectangle(-110,-95.1,220,175.1), new cjs.Rectangle(-110,-94.7,220,174.8), new cjs.Rectangle(-110,-93.8,220,173.9), new cjs.Rectangle(-110,-92.4,220,172.5), new cjs.Rectangle(-110,-90.6,220,170.7), new cjs.Rectangle(-110,-87.7,220,167.8), new cjs.Rectangle(-110,-84.8,220,164.8), new cjs.Rectangle(-110,-81.5,220,161.5), rect=new cjs.Rectangle(-110,-80,220,160), rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-110,-82.7,220,162.7), new cjs.Rectangle(-110,-85.4,220,165.5), new cjs.Rectangle(-110,-88.1,220,168.1), new cjs.Rectangle(-110,-90.6,220,170.7), new cjs.Rectangle(-110,-92.7,220,172.8), new cjs.Rectangle(-110,-94.2,220,174.2), new cjs.Rectangle(-110,-95,220,175), new cjs.Rectangle(-110,-95.1,220,175.1), new cjs.Rectangle(-110,-94.6,220,174.6), new cjs.Rectangle(-110,-93.4,220,173.5), new cjs.Rectangle(-110,-91.7,220,171.8), new cjs.Rectangle(-110,-92.8,220,172.8), new cjs.Rectangle(-110,-93.6,220,173.7), new cjs.Rectangle(-110,-94.3,220,174.3), rect=new cjs.Rectangle(-110,-94.4,220,174.5), rect, new cjs.Rectangle(-110,-94.1,220,174.2), new cjs.Rectangle(-110,-93.4,220,173.4), new cjs.Rectangle(-110,-92.5,220,172.6), new cjs.Rectangle(-110,-89.5,220,169.6), new cjs.Rectangle(-110,-86.5,220,166.6), new cjs.Rectangle(-110,-83.3,220,163.3), new cjs.Rectangle(-110,-80,220,160), new cjs.Rectangle(-113.3,-80,223.4,160), new cjs.Rectangle(-117,-80,227,160), new cjs.Rectangle(-120.5,-80,230.5,160)];


(lib.filters_exit_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.filters_body_exit_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:0.9,scaleY:0.9},19).to({scaleX:1,scaleY:1},30).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-25,90,50);
p.frameBounds = [rect, new cjs.Rectangle(-44.7,-24.8,89.6,49.8), new cjs.Rectangle(-44.5,-24.7,89.1,49.5), new cjs.Rectangle(-44.2,-24.6,88.6,49.2), new cjs.Rectangle(-44,-24.4,88.1,49), new cjs.Rectangle(-43.8,-24.3,87.7,48.7), new cjs.Rectangle(-43.5,-24.2,87.2,48.4), new cjs.Rectangle(-43.3,-24,86.7,48.2), new cjs.Rectangle(-43.1,-23.9,86.2,47.9), new cjs.Rectangle(-42.8,-23.8,85.8,47.7), new cjs.Rectangle(-42.6,-23.6,85.3,47.3), new cjs.Rectangle(-42.3,-23.5,84.8,47.1), new cjs.Rectangle(-42.1,-23.4,84.3,46.8), new cjs.Rectangle(-41.9,-23.2,83.9,46.6), new cjs.Rectangle(-41.6,-23.1,83.4,46.3), new cjs.Rectangle(-41.4,-23,82.9,46.1), new cjs.Rectangle(-41.2,-22.8,82.4,45.8), new cjs.Rectangle(-40.9,-22.7,82,45.6), new cjs.Rectangle(-40.7,-22.6,81.5,45.3), new cjs.Rectangle(-40.5,-22.5,81,45), new cjs.Rectangle(-40.6,-22.5,81.3,45.2), new cjs.Rectangle(-40.7,-22.6,81.6,45.3), new cjs.Rectangle(-40.9,-22.7,81.9,45.5), new cjs.Rectangle(-41,-22.8,82.2,45.7), new cjs.Rectangle(-41.2,-22.9,82.5,45.8), new cjs.Rectangle(-41.3,-22.9,82.8,46), new cjs.Rectangle(-41.5,-23,83.1,46.2), new cjs.Rectangle(-41.6,-23.1,83.4,46.3), new cjs.Rectangle(-41.8,-23.2,83.7,46.5), new cjs.Rectangle(-41.9,-23.3,84,46.7), new cjs.Rectangle(-42.1,-23.4,84.3,46.8), new cjs.Rectangle(-42.2,-23.4,84.6,47), new cjs.Rectangle(-42.4,-23.5,84.9,47.2), new cjs.Rectangle(-42.5,-23.6,85.2,47.3), new cjs.Rectangle(-42.7,-23.7,85.5,47.5), new cjs.Rectangle(-42.8,-23.8,85.8,47.7), new cjs.Rectangle(-43,-23.9,86.1,47.8), new cjs.Rectangle(-43.1,-23.9,86.4,48), new cjs.Rectangle(-43.3,-24,86.7,48.2), new cjs.Rectangle(-43.4,-24.1,87,48.3), new cjs.Rectangle(-43.6,-24.2,87.3,48.5), new cjs.Rectangle(-43.7,-24.3,87.6,48.7), new cjs.Rectangle(-43.9,-24.4,87.9,48.8), new cjs.Rectangle(-44,-24.4,88.2,49), new cjs.Rectangle(-44.2,-24.5,88.5,49.2), new cjs.Rectangle(-44.3,-24.6,88.8,49.3), new cjs.Rectangle(-44.5,-24.7,89.1,49.5), new cjs.Rectangle(-44.6,-24.8,89.4,49.7), new cjs.Rectangle(-44.8,-24.9,89.7,49.8), new cjs.Rectangle(-45,-25,90,50)];


(lib.face7 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 3
	this.instance = new lib.eye3();
	this.instance.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 9
	this.instance_1 = new lib.make1_7();
	this.instance_1.setTransform(56.9,-14);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 8
	this.instance_2 = new lib.make7_9();
	this.instance_2.setTransform(70.9,-64);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 10
	this.instance_3 = new lib.make7_8();
	this.instance_3.setTransform(63.4,-61.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// Слой 7
	this.instance_4 = new lib.make7_6();
	this.instance_4.setTransform(31.4,38);

	this.instance_5 = new lib.make7_5();
	this.instance_5.setTransform(35,40.4);

	this.instance_6 = new lib.make7_4();
	this.instance_6.setTransform(81.4,-25);

	this.instance_7 = new lib.make7_3();
	this.instance_7.setTransform(-2,-22.1);

	this.instance_8 = new lib.make7_2();
	this.instance_8.setTransform(-73.6,-2.6);

	this.instance_9 = new lib.make7_1();
	this.instance_9.setTransform(117.4,-13);

	this.instance_10 = new lib.make7_10();
	this.instance_10.setTransform(45.4,-186.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4}]}).wait(1));

	// Слой 1
	this.instance_11 = new lib.face_img();
	this.instance_11.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect];


(lib.face6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 3
	this.instance = new lib.eye3();
	this.instance.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 4
	this.instance_1 = new lib.make1_7();
	this.instance_1.setTransform(57,-14);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 2
	this.instance_2 = new lib.make6_7();
	this.instance_2.setTransform(108.4,18.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 7
	this.instance_3 = new lib.make6_5();
	this.instance_3.setTransform(77.4,17.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// Слой 8
	this.instance_4 = new lib.make6_6();
	this.instance_4.setTransform(63.4,17.4);

	this.instance_5 = new lib.make6_4();
	this.instance_5.setTransform(57,20.4);

	this.instance_6 = new lib.make6_4_1();
	this.instance_6.setTransform(57,20.4);
	this.instance_6.alpha = 0.012;

	this.instance_7 = new lib.make6_1();
	this.instance_7.setTransform(42.6,-26);

	this.instance_8 = new lib.make6_3();
	this.instance_8.setTransform(115.4,163);

	this.instance_9 = new lib.make6_2();
	this.instance_9.setTransform(-2,152);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4}]}).wait(1));

	// Слой 1
	this.instance_10 = new lib.face_img();
	this.instance_10.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect];


(lib.face5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.make5_7();
	this.instance.setTransform(45.4,-186.6);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 3
	this.instance_1 = new lib.eye3();
	this.instance_1.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 4
	this.instance_2 = new lib.make5_4();
	this.instance_2.setTransform(17.4,47.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 7
	this.instance_3 = new lib.make5_6();
	this.instance_3.setTransform(48.4,-67);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// Слой 8
	this.instance_4 = new lib.make5_5();
	this.instance_4.setTransform(59.4,-62.6);

	this.instance_5 = new lib.make5_3();
	this.instance_5.setTransform(47.4,42.4);

	this.instance_6 = new lib.make5_2();
	this.instance_6.setTransform(97.4,-60.1);

	this.instance_7 = new lib.make5_1();
	this.instance_7.setTransform(22.4,-66.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4}]}).wait(1));

	// Слой 1
	this.instance_8 = new lib.face_img();
	this.instance_8.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect];


(lib.face4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 5
	this.instance = new lib.make4_7();
	this.instance.setTransform(45.5,-187.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 7
	this.instance_1 = new lib.make4_6();
	this.instance_1.setTransform(45.5,-187.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 3
	this.instance_2 = new lib.eye3();
	this.instance_2.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 8
	this.instance_3 = new lib.make4_5();
	this.instance_3.setTransform(54,-11);

	this.instance_4 = new lib.make4_4();
	this.instance_4.setTransform(60,138.4);

	this.instance_5 = new lib.make4_3();
	this.instance_5.setTransform(73.2,227.4);

	this.instance_6 = new lib.make4_2();
	this.instance_6.setTransform(47.5,189.4);

	this.instance_7 = new lib.make4_1();
	this.instance_7.setTransform(56,129.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3}]}).wait(1));

	// Слой 1
	this.instance_8 = new lib.face_img();
	this.instance_8.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,601.4);
p.frameBounds = [rect];


(lib.face3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 3
	this.instance = new lib.eye3();
	this.instance.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 6
	this.instance_1 = new lib.make3_8();
	this.instance_1.setTransform(22.4,-32.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 7
	this.instance_2 = new lib.make1_7();
	this.instance_2.setTransform(55,-12);

	this.instance_3 = new lib.make3_9();
	this.instance_3.setTransform(24.4,43.4);

	this.instance_4 = new lib.make3_7();
	this.instance_4.setTransform(106,35.6);

	this.instance_5 = new lib.make3_6();
	this.instance_5.setTransform(-22.6,45.4);

	this.instance_6 = new lib.make3_5();
	this.instance_6.setTransform(22.4,-39);

	this.instance_7 = new lib.make3_2();
	this.instance_7.setTransform(59.4,188.4);

	this.instance_8 = new lib.make3_4();
	this.instance_8.setTransform(97.4,-17);

	this.instance_9 = new lib.make3_3();
	this.instance_9.setTransform(-13.6,-14.1);

	this.instance_10 = new lib.make3_1();
	this.instance_10.setTransform(-37.6,149.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2}]}).wait(1));

	// Слой 1
	this.instance_11 = new lib.face_img();
	this.instance_11.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600.4);
p.frameBounds = [rect];


(lib.face2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// бровь
	this.instance = new lib.make2_7();
	this.instance.setTransform(152.4,-193);

	this.instance_1 = new lib.make2_6();
	this.instance_1.setTransform(45.5,-187.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	// Слой 3
	this.instance_2 = new lib.eye3();
	this.instance_2.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 7
	this.instance_3 = new lib.make2_4();
	this.instance_3.setTransform(83,52);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// Слой 8
	this.instance_4 = new lib.make2_5();
	this.instance_4.setTransform(60,-19);

	this.instance_5 = new lib.make2_3();
	this.instance_5.setTransform(46.4,-1.6);

	this.instance_6 = new lib.make2_2();
	this.instance_6.setTransform(54.4,8);

	this.instance_7 = new lib.make2_1();
	this.instance_7.setTransform(38.9,-11.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4}]}).wait(1));

	// Слой 1
	this.instance_8 = new lib.face_img();
	this.instance_8.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect];


(lib.face1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// бровь
	this.instance = new lib.make1_9();
	this.instance.setTransform(156.5,-193);

	this.instance_1 = new lib.make1_8();
	this.instance_1.setTransform(45.5,-187.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	// Слой 3
	this.instance_2 = new lib.eye3();
	this.instance_2.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 4
	this.instance_3 = new lib.make1_7();
	this.instance_3.setTransform(50.5,-5.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// розовые тени
	this.instance_4 = new lib.make1_6();
	this.instance_4.setTransform(48.5,-17.5);

	this.instance_5 = new lib.make1_3();
	this.instance_5.setTransform(27.5,47.3);

	this.instance_6 = new lib.make1_2();
	this.instance_6.setTransform(53.5,44.3);

	this.instance_7 = new lib.make1_5();
	this.instance_7.setTransform(211.4,-83.6);

	this.instance_8 = new lib.make1_4();
	this.instance_8.setTransform(210,-84.5);

	this.instance_9 = new lib.make1_1();
	this.instance_9.setTransform(31,-28.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4}]}).wait(1));

	// Слой 1
	this.instance_10 = new lib.face_img();
	this.instance_10.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect];


(lib.face_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{location_1:0,location_2:1,location_3:2,location_4:3,location_5:4,location_6:5,location_7:6});

	// graph
	this.instance = new lib.face1();

	this.instance_1 = new lib.face2();

	this.instance_2 = new lib.face3();

	this.instance_3 = new lib.face4();

	this.instance_4 = new lib.face5();

	this.instance_5 = new lib.face6();

	this.instance_6 = new lib.face7();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect, rect, new cjs.Rectangle(-561.5,-300,1123,600.4), new cjs.Rectangle(-561.5,-300,1123,601.4), rect=new cjs.Rectangle(-561.5,-300,1123,600), rect, rect];


(lib.corner_filters_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// title
	this.instance = new lib.title_filter_mc();
	this.instance.setTransform(14.9,-14.7,1,1,45,0,0,0.6,0.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.instance_1 = new lib.corner_filters_img();
	this.instance_1.setTransform(-90,-90);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-99.3,189.4,189.3);
p.frameBounds = [rect];


(lib.body_hint_filter_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{"en":0,"ru":1,"de":2,"fr":3,"es":4,"pt":5});

	// graph
	this.instance = new lib.hint_filter_en_img();
	this.instance.setTransform(-90,-30);

	this.instance_1 = new lib.hint_filter_ru_img();
	this.instance_1.setTransform(-90,-30);

	this.instance_2 = new lib.hint_filter_de_img();
	this.instance_2.setTransform(-90,-30);

	this.instance_3 = new lib.hint_filter_fr_img();
	this.instance_3.setTransform(-90,-30);

	this.instance_4 = new lib.hint_filter_es_img();
	this.instance_4.setTransform(-90,-30);

	this.instance_5 = new lib.hint_filter_pt_img();
	this.instance_5.setTransform(-90,-30);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).wait(1));

	// decor
	this.instance_6 = new lib.hint_filter_arrow_mc();
	this.instance_6.setTransform(60,60);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(6));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-30,210,150);
p.frameBounds = [rect, rect, rect, rect, rect, rect];


(lib.arrow_42_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-199,-161,326,300);
p.frameBounds = [rect];


(lib.arrow_41_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.round_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-180,-180,295,360);
p.frameBounds = [rect];


(lib.arrow_40_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-199,-161,326,300);
p.frameBounds = [rect];


(lib.arrow_39_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-199,-161,326,300);
p.frameBounds = [rect];


(lib.arrow_38_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-199,-161,326,300);
p.frameBounds = [rect];


(lib.arrow_37_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.round_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-180,-180,295,360);
p.frameBounds = [rect];


(lib.arrow_36_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.round_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-180,-180,295,360);
p.frameBounds = [rect];


(lib.arrow_35_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-199,-161,326,300);
p.frameBounds = [rect];


(lib.arrow_34_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-199,-161,326,300);
p.frameBounds = [rect];


(lib.arrow_33_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.round_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-180,-180,295,360);
p.frameBounds = [rect];


(lib.arrow_32_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.round_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-180,-180,295,360);
p.frameBounds = [rect];


(lib.arrow_31_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.round_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-180,-180,295,360);
p.frameBounds = [rect];


(lib.arrow_30_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-199,-161,326,300);
p.frameBounds = [rect];


(lib.arrow_29_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-199,-161,326,300);
p.frameBounds = [rect];


(lib.arrow_28_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.round_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-180,-180,295,360);
p.frameBounds = [rect];


(lib.arrow_27_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.round_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-180,-180,295,360);
p.frameBounds = [rect];


(lib.arrow_26_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.round_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-180,-180,295,360);
p.frameBounds = [rect];


(lib.arrow_25_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-199,-161,326,300);
p.frameBounds = [rect];


(lib.arrow_24_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-199,-161,326,300);
p.frameBounds = [rect];


(lib.arrow_23_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-199,-161,326,300);
p.frameBounds = [rect];


(lib.arrow_22_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-199,-161,326,300);
p.frameBounds = [rect];


(lib.arrow_21_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-199,-161,326,300);
p.frameBounds = [rect];


(lib.arrow_20_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-199,-161,326,300);
p.frameBounds = [rect];


(lib.arrow_19_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-199,-161,326,300);
p.frameBounds = [rect];


(lib.arrow_18_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.round_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-180,-180,295,360);
p.frameBounds = [rect];


(lib.arrow_17_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.round_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-180,-180,295,360);
p.frameBounds = [rect];


(lib.arrow_16_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-199,-161,326,300);
p.frameBounds = [rect];


(lib.arrow_15_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-199,-161,326,300);
p.frameBounds = [rect];


(lib.arrow_14_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-199,-161,326,300);
p.frameBounds = [rect];


(lib.arrow_13_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-199,-161,326,300);
p.frameBounds = [rect];


(lib.arrow_12_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.round_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-180,-180,295,360);
p.frameBounds = [rect];


(lib.arrow_11_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-199,-161,326,300);
p.frameBounds = [rect];


(lib.arrow_10_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-199,-161,326,300);
p.frameBounds = [rect];


(lib.arrow_9_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-199,-161,326,300);
p.frameBounds = [rect];


(lib.arrow_8_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-199,-161,326,300);
p.frameBounds = [rect];


(lib.arrow_7_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.round_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-180,-180,295,360);
p.frameBounds = [rect];


(lib.arrow_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-199,-161,326,300);
p.frameBounds = [rect];


(lib.arrow_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.round_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-180,-180,295,360);
p.frameBounds = [rect];


(lib.arrow_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.round_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-180,-180,295,360);
p.frameBounds = [rect];


(lib.arrow_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.round_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-180,-180,295,360);
p.frameBounds = [rect];


(lib.arrow_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-199,-161,326,300);
p.frameBounds = [rect];


(lib.arrow_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-199,-161,326,300);
p.frameBounds = [rect];


(lib.animation7_33 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_97 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(97).call(this.frame_97).wait(1));

	// Слой 4
	this.instance = new lib.kist2();
	this.instance.setTransform(106.6,70.8,0.529,0.529,-143.8);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:90.6},3).to({x:102.6},3).to({x:91.6},3).to({rotation:-48,x:-17.4,y:34.8},10).to({x:136.6,y:-18.6},15).to({x:243.6,y:-28.6},17).to({x:316.3,y:-71.6},10).to({x:239.8,y:-20.6},8).to({x:121.8},9).to({x:-18.2,y:41.4},10).to({x:52.2,y:156.3,alpha:0.012},8).to({_off:true},1).wait(1));

	// Слой 6
	this.instance_1 = new lib.shadows6();
	this.instance_1.setTransform(23,141.1,1.273,1.273);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(9).to({y:221.1,alpha:0.012},9).to({_off:true},1).wait(79));

	// Слой 2
	this.instance_2 = new lib.podlogka();
	this.instance_2.setTransform(40.9,0);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(26).to({alpha:0.012},12).to({_off:true},1).wait(59));

	// Слой 3
	this.instance_3 = new lib.eye1();
	this.instance_3.setTransform(18,11);

	this.instance_4 = new lib.eye3();
	this.instance_4.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_3}]}).to({state:[{t:this.instance_4}]},97).wait(1));

	// Слой 9
	this.instance_5 = new lib.make1_7();
	this.instance_5.setTransform(56.9,-14);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(98));

	// Слой 8
	this.instance_6 = new lib.make7_9();
	this.instance_6.setTransform(70.9,-64);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(98));

	// Слой 10
	this.instance_7 = new lib.make7_8();
	this.instance_7.setTransform(63.4,-61.3);
	this.instance_7.alpha = 0.012;
	this.instance_7._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(18).to({_off:false},0).to({alpha:1},71).wait(9));

	// Слой 7
	this.instance_8 = new lib.make7_6();
	this.instance_8.setTransform(31.4,38);

	this.instance_9 = new lib.make7_5();
	this.instance_9.setTransform(35,40.4);

	this.instance_10 = new lib.make7_4();
	this.instance_10.setTransform(81.4,-25);

	this.instance_11 = new lib.make7_3();
	this.instance_11.setTransform(-2,-22.1);

	this.instance_12 = new lib.make7_2();
	this.instance_12.setTransform(-73.6,-2.6);

	this.instance_13 = new lib.make7_1();
	this.instance_13.setTransform(117.4,-13);

	this.instance_14 = new lib.make7_10();
	this.instance_14.setTransform(45.4,-186.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8}]}).wait(98));

	// Слой 1
	this.instance_15 = new lib.face_img();
	this.instance_15.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(98));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation7_31 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 4
	this.instance = new lib.kist2();
	this.instance.setTransform(214.5,144.9,0.529,0.529,-143.8);
	this.instance.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:106.6,y:70.8,alpha:1},9).wait(1));

	// Слой 6
	this.instance_1 = new lib.shadows6();
	this.instance_1.setTransform(-273.9,49.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({scaleX:1.27,scaleY:1.27,x:23,y:141.1},9).wait(1));

	// Слой 2
	this.instance_2 = new lib.podlogka_img();
	this.instance_2.setTransform(-345.1,-225);

	this.instance_3 = new lib.podlogka_img();
	this.instance_3.setTransform(276.9,-225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_3},{t:this.instance_2}]}).wait(10));

	// Слой 3
	this.instance_4 = new lib.eye1();
	this.instance_4.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(10));

	// Слой 9
	this.instance_5 = new lib.make1_7();
	this.instance_5.setTransform(56.9,-14);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(10));

	// Слой 8
	this.instance_6 = new lib.make7_9();
	this.instance_6.setTransform(70.9,-64);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(10));

	// Слой 7
	this.instance_7 = new lib.make7_6();
	this.instance_7.setTransform(31.4,38);

	this.instance_8 = new lib.make7_5();
	this.instance_8.setTransform(35,40.4);

	this.instance_9 = new lib.make7_4();
	this.instance_9.setTransform(81.4,-25);

	this.instance_10 = new lib.make7_3();
	this.instance_10.setTransform(-2,-22.1);

	this.instance_11 = new lib.make7_2();
	this.instance_11.setTransform(-73.6,-2.6);

	this.instance_12 = new lib.make7_1();
	this.instance_12.setTransform(117.4,-13);

	this.instance_13 = new lib.make7_10();
	this.instance_13.setTransform(45.4,-186.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7}]}).wait(10));

	// Слой 1
	this.instance_14 = new lib.face_img();
	this.instance_14.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation7_29 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_89 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(89).call(this.frame_89).wait(1));

	// Слой 4
	this.instance = new lib.podvodka1_2();
	this.instance.setTransform(295.4,2.9,0.856,0.856,144.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:-45.8,y:95.8},4).to({x:-18.4,y:34.5},5).to({x:22.6,y:45.5},5).to({x:51.2,y:11.5},5).to({x:97.2,y:31.5},5).to({x:117.2,y:7},5).to({x:183.2,y:23},5).to({x:197.2,y:-5.5},5).to({x:245.2,y:5.2},5).to({x:254.2,y:-19.9},6).to({x:279.2},6).to({x:290.2,y:-41.9},6).to({x:309.7,y:-52.9},6).to({x:241.7,y:5.2},6).to({x:162.7,y:34.5},8).to({x:168.7,y:141.5,alpha:0.012},6).to({_off:true},1).wait(1));

	// Слой 6
	this.instance_1 = new lib.shadows6();
	this.instance_1.setTransform(-273.9,49.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(90));

	// Слой 2
	this.instance_2 = new lib.podlogka_img();
	this.instance_2.setTransform(-345.1,-225);

	this.instance_3 = new lib.podlogka_img();
	this.instance_3.setTransform(276.9,-225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_3},{t:this.instance_2}]}).wait(90));

	// Слой 3
	this.instance_4 = new lib.eye1();
	this.instance_4.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(90));

	// Слой 9
	this.instance_5 = new lib.make1_7();
	this.instance_5.setTransform(56.9,-14);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(90));

	// Слой 8
	this.instance_6 = new lib.make7_9();
	this.instance_6.setTransform(70.9,-64);
	this.instance_6.alpha = 0.012;
	this.instance_6._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(4).to({_off:false},0).to({alpha:1},78).wait(8));

	// Слой 7
	this.instance_7 = new lib.make7_6();
	this.instance_7.setTransform(31.4,38);

	this.instance_8 = new lib.make7_5();
	this.instance_8.setTransform(35,40.4);

	this.instance_9 = new lib.make7_4();
	this.instance_9.setTransform(81.4,-25);

	this.instance_10 = new lib.make7_3();
	this.instance_10.setTransform(-2,-22.1);

	this.instance_11 = new lib.make7_2();
	this.instance_11.setTransform(-73.6,-2.6);

	this.instance_12 = new lib.make7_1();
	this.instance_12.setTransform(117.4,-13);

	this.instance_13 = new lib.make7_10();
	this.instance_13.setTransform(45.4,-186.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7}]}).wait(90));

	// Слой 1
	this.instance_14 = new lib.face_img();
	this.instance_14.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(90));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation7_27 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_51 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(51).call(this.frame_51).wait(1));

	// Слой 4
	this.instance = new lib.podvodka1_2();
	this.instance.setTransform(-29.3,-32.6,0.856,0.856,60);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:40.7,y:-86.2},8).to({rotation:84.5,x:151.7,y:-57.3},12).to({rotation:99.5,x:250.7,y:-2.3},13).to({rotation:69.5,x:318.4,y:-58.1},10).to({rotation:144.5,x:295.4,y:2.9},8).wait(1));

	// Слой 6
	this.instance_1 = new lib.shadows6();
	this.instance_1.setTransform(-273.9,49.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(52));

	// Слой 2
	this.instance_2 = new lib.podlogka_img();
	this.instance_2.setTransform(-345.1,-225);

	this.instance_3 = new lib.podlogka_img();
	this.instance_3.setTransform(276.9,-225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_3},{t:this.instance_2}]}).wait(52));

	// Слой 3
	this.instance_4 = new lib.eye1();
	this.instance_4.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(52));

	// Слой 8
	this.instance_5 = new lib.make1_7();
	this.instance_5.setTransform(56.9,-14);
	this.instance_5.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).to({alpha:1},43).wait(9));

	// Слой 7
	this.instance_6 = new lib.make7_6();
	this.instance_6.setTransform(31.4,38);

	this.instance_7 = new lib.make7_5();
	this.instance_7.setTransform(35,40.4);

	this.instance_8 = new lib.make7_4();
	this.instance_8.setTransform(81.4,-25);

	this.instance_9 = new lib.make7_3();
	this.instance_9.setTransform(-2,-22.1);

	this.instance_10 = new lib.make7_2();
	this.instance_10.setTransform(-73.6,-2.6);

	this.instance_11 = new lib.make7_1();
	this.instance_11.setTransform(117.4,-13);

	this.instance_12 = new lib.make7_10();
	this.instance_12.setTransform(45.4,-186.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6}]}).wait(52));

	// Слой 1
	this.instance_13 = new lib.face_img();
	this.instance_13.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(52));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation7_25 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 4
	this.instance = new lib.podvodka1_2();
	this.instance.setTransform(390.1,-83.6,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:0.86,scaleY:0.86,rotation:60,x:-29.3,y:-32.6},9).wait(1));

	// Слой 8
	this.instance_1 = new lib.podvodka1_1();
	this.instance_1.setTransform(360.4,-65.2,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({_off:true},1).wait(9));

	// Слой 6
	this.instance_2 = new lib.shadows6();
	this.instance_2.setTransform(-273.9,49.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(10));

	// Слой 2
	this.instance_3 = new lib.podlogka_img();
	this.instance_3.setTransform(-345.1,-225);

	this.instance_4 = new lib.podlogka_img();
	this.instance_4.setTransform(276.9,-225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_4},{t:this.instance_3}]}).wait(10));

	// Слой 3
	this.instance_5 = new lib.eye1();
	this.instance_5.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(10));

	// Слой 7
	this.instance_6 = new lib.make7_6();
	this.instance_6.setTransform(31.4,38);

	this.instance_7 = new lib.make7_5();
	this.instance_7.setTransform(35,40.4);

	this.instance_8 = new lib.make7_4();
	this.instance_8.setTransform(81.4,-25);

	this.instance_9 = new lib.make7_3();
	this.instance_9.setTransform(-2,-22.1);

	this.instance_10 = new lib.make7_2();
	this.instance_10.setTransform(-73.6,-2.6);

	this.instance_11 = new lib.make7_1();
	this.instance_11.setTransform(117.4,-13);

	this.instance_12 = new lib.make7_10();
	this.instance_12.setTransform(45.4,-186.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6}]}).wait(10));

	// Слой 1
	this.instance_13 = new lib.face_img();
	this.instance_13.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation7_23 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_49 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(49).call(this.frame_49).wait(1));

	// Слой 4
	this.instance = new lib.pencil3();
	this.instance.setTransform(-48,153.5,1.22,1.22,-30);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:-15.3,y:149.5},8).to({x:92.7,y:166.4},16).to({x:208.8,y:133.3},17).to({x:216.8,y:223.2,alpha:0.012},7).to({_off:true},1).wait(1));

	// Слой 6
	this.instance_1 = new lib.shadows6();
	this.instance_1.setTransform(-273.9,49.3);

	this.instance_2 = new lib.podvodka1_2();
	this.instance_2.setTransform(390.1,-83.6,0.637,0.637);

	this.instance_3 = new lib.podvodka1_1();
	this.instance_3.setTransform(360.4,-65.2,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_3},{t:this.instance_2},{t:this.instance_1}]}).wait(50));

	// Слой 2
	this.instance_4 = new lib.podlogka_img();
	this.instance_4.setTransform(-345.1,-225);

	this.instance_5 = new lib.podlogka_img();
	this.instance_5.setTransform(276.9,-225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_5},{t:this.instance_4}]}).wait(50));

	// Слой 3
	this.instance_6 = new lib.eye1();
	this.instance_6.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(50));

	// Слой 8
	this.instance_7 = new lib.make7_6();
	this.instance_7.setTransform(31.4,38);
	this.instance_7.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_7).to({alpha:1},41).wait(9));

	// Слой 7
	this.instance_8 = new lib.make7_5();
	this.instance_8.setTransform(35,40.4);

	this.instance_9 = new lib.make7_4();
	this.instance_9.setTransform(81.4,-25);

	this.instance_10 = new lib.make7_3();
	this.instance_10.setTransform(-2,-22.1);

	this.instance_11 = new lib.make7_2();
	this.instance_11.setTransform(-73.6,-2.6);

	this.instance_12 = new lib.make7_1();
	this.instance_12.setTransform(117.4,-13);

	this.instance_13 = new lib.make7_10();
	this.instance_13.setTransform(45.4,-186.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8}]}).wait(50));

	// Слой 1
	this.instance_14 = new lib.face_img();
	this.instance_14.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(50));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-561.5,-300,1123,610.7), new cjs.Rectangle(-561.5,-300,1123,623.6), new cjs.Rectangle(-561.5,-300,1123,636.5), new cjs.Rectangle(-561.5,-300,1123,600)];


(lib.animation7_21 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 4
	this.instance = new lib.pencil3();
	this.instance.setTransform(-302.9,-111.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:1.22,scaleY:1.22,rotation:-30,x:-48,y:153.5},9).wait(1));

	// Слой 6
	this.instance_1 = new lib.shadows6();
	this.instance_1.setTransform(-273.9,49.3);

	this.instance_2 = new lib.podvodka1_2();
	this.instance_2.setTransform(390.1,-83.6,0.637,0.637);

	this.instance_3 = new lib.podvodka1_1();
	this.instance_3.setTransform(360.4,-65.2,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_3},{t:this.instance_2},{t:this.instance_1}]}).wait(10));

	// Слой 2
	this.instance_4 = new lib.podlogka_img();
	this.instance_4.setTransform(-345.1,-225);

	this.instance_5 = new lib.podlogka_img();
	this.instance_5.setTransform(276.9,-225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_5},{t:this.instance_4}]}).wait(10));

	// Слой 3
	this.instance_6 = new lib.eye1();
	this.instance_6.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(10));

	// Слой 7
	this.instance_7 = new lib.make7_5();
	this.instance_7.setTransform(35,40.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(10));

	// Слой 9
	this.instance_8 = new lib.make7_4();
	this.instance_8.setTransform(81.4,-25);

	this.instance_9 = new lib.make7_3();
	this.instance_9.setTransform(-2,-22.1);

	this.instance_10 = new lib.make7_2();
	this.instance_10.setTransform(-73.6,-2.6);

	this.instance_11 = new lib.make7_1();
	this.instance_11.setTransform(117.4,-13);

	this.instance_12 = new lib.make7_10();
	this.instance_12.setTransform(45.4,-186.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8}]}).wait(10));

	// Слой 1
	this.instance_13 = new lib.face_img();
	this.instance_13.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation7_19 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_34 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(34).call(this.frame_34).wait(1));

	// Слой 4
	this.instance = new lib.pencil2();
	this.instance.setTransform(24,144.3,1.383,1.383,-45);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:139.9,y:168.3},14).to({x:250.9,y:120.3},15).to({x:239,y:212.3,alpha:0.012},4).to({_off:true},1).wait(1));

	// Слой 6
	this.instance_1 = new lib.shadows6();
	this.instance_1.setTransform(-273.9,49.3);

	this.instance_2 = new lib.pencil3();
	this.instance_2.setTransform(-302.9,-111.5);

	this.instance_3 = new lib.podvodka1_2();
	this.instance_3.setTransform(390.1,-83.6,0.637,0.637);

	this.instance_4 = new lib.podvodka1_1();
	this.instance_4.setTransform(360.4,-65.2,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1}]}).wait(35));

	// Слой 2
	this.instance_5 = new lib.podlogka_img();
	this.instance_5.setTransform(-345.1,-225);

	this.instance_6 = new lib.podlogka_img();
	this.instance_6.setTransform(276.9,-225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_6},{t:this.instance_5}]}).wait(35));

	// Слой 3
	this.instance_7 = new lib.eye1();
	this.instance_7.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(35));

	// Слой 7
	this.instance_8 = new lib.make7_5();
	this.instance_8.setTransform(35,40.4);
	this.instance_8.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_8).to({alpha:1},29).wait(6));

	// Слой 9
	this.instance_9 = new lib.make7_4();
	this.instance_9.setTransform(81.4,-25);

	this.instance_10 = new lib.make7_3();
	this.instance_10.setTransform(-2,-22.1);

	this.instance_11 = new lib.make7_2();
	this.instance_11.setTransform(-73.6,-2.6);

	this.instance_12 = new lib.make7_1();
	this.instance_12.setTransform(117.4,-13);

	this.instance_13 = new lib.make7_10();
	this.instance_13.setTransform(45.4,-186.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9}]}).wait(35));

	// Слой 1
	this.instance_14 = new lib.face_img();
	this.instance_14.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(35));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-561.5,-300,1123,622.8), new cjs.Rectangle(-561.5,-300,1123,600)];


(lib.animation7_17 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 4
	this.instance = new lib.pencil2();
	this.instance.setTransform(315,-86.7);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:1.38,scaleY:1.38,rotation:-45,x:24,y:144.3},9).wait(1));

	// Слой 6
	this.instance_1 = new lib.shadows6();
	this.instance_1.setTransform(-273.9,49.3);

	this.instance_2 = new lib.pencil3();
	this.instance_2.setTransform(-302.9,-111.5);

	this.instance_3 = new lib.podvodka1_2();
	this.instance_3.setTransform(390.1,-83.6,0.637,0.637);

	this.instance_4 = new lib.podvodka1_1();
	this.instance_4.setTransform(360.4,-65.2,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1}]}).wait(10));

	// Слой 2
	this.instance_5 = new lib.podlogka_img();
	this.instance_5.setTransform(-345.1,-225);

	this.instance_6 = new lib.podlogka_img();
	this.instance_6.setTransform(276.9,-225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_6},{t:this.instance_5}]}).wait(10));

	// Слой 3
	this.instance_7 = new lib.eye1();
	this.instance_7.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(10));

	// Слой 9
	this.instance_8 = new lib.make7_4();
	this.instance_8.setTransform(81.4,-25);

	this.instance_9 = new lib.make7_3();
	this.instance_9.setTransform(-2,-22.1);

	this.instance_10 = new lib.make7_2();
	this.instance_10.setTransform(-73.6,-2.6);

	this.instance_11 = new lib.make7_1();
	this.instance_11.setTransform(117.4,-13);

	this.instance_12 = new lib.make7_10();
	this.instance_12.setTransform(45.4,-186.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8}]}).wait(10));

	// Слой 1
	this.instance_13 = new lib.face_img();
	this.instance_13.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation7_15 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_154 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(154).call(this.frame_154).wait(1));

	// Слой 8
	this.instance = new lib.kist2();
	this.instance.setTransform(27.6,113.8,0.529,0.529,-143.8);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:10.6},3).to({x:23.6},3).to({rotation:-33.7,x:4.6,y:12.8},7).to({x:41.6,y:115.5},13).to({x:76.6,y:107.5},4).to({x:48.6,y:-6.6},12).to({x:97.6,y:-17.9},4).to({x:108.6,y:106},11).to({rotation:-143.8,x:94.6,y:118.8},4).to({x:76.6},3).to({x:90.6},3).to({x:76.6},3).to({x:88.6},3).to({rotation:-38.8,x:153.6,y:84.8},14).to({x:148.5,y:-17.2},13).to({x:187.5,y:88.3},10).to({x:195.5,y:7.3},13).to({x:226.2,y:49.3},12).to({x:126.2,y:102.5},10).to({x:230.2,y:213.6,alpha:0.012},8).to({_off:true},1).wait(1));

	// Слой 4
	this.instance_1 = new lib.shadows1();
	this.instance_1.setTransform(5,186.5,1.393,1.393);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(73).to({y:292.5,alpha:0.012},11).to({_off:true},1).wait(70));

	// Слой 6
	this.instance_2 = new lib.shadows6();
	this.instance_2.setTransform(-273.9,49.3);

	this.instance_3 = new lib.pencil3();
	this.instance_3.setTransform(-302.9,-111.5);

	this.instance_4 = new lib.pencil2();
	this.instance_4.setTransform(315,-86.7);

	this.instance_5 = new lib.podvodka1_2();
	this.instance_5.setTransform(390.1,-83.6,0.637,0.637);

	this.instance_6 = new lib.podvodka1_1();
	this.instance_6.setTransform(360.4,-65.2,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2}]}).wait(155));

	// Слой 2
	this.instance_7 = new lib.podlogka_img();
	this.instance_7.setTransform(-345.1,-225);

	this.instance_8 = new lib.podlogka_img();
	this.instance_8.setTransform(276.9,-225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_8},{t:this.instance_7}]}).wait(155));

	// Слой 3
	this.instance_9 = new lib.eye2();
	this.instance_9.setTransform(18,11);

	this.instance_10 = new lib.eye1();
	this.instance_10.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_9}]}).to({state:[{t:this.instance_10}]},154).wait(1));

	// Слой 11
	this.instance_11 = new lib.make7_4();
	this.instance_11.setTransform(81.4,-25);
	this.instance_11.alpha = 0.012;
	this.instance_11._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(87).to({_off:false},0).to({alpha:1},58).wait(10));

	// Слой 10
	this.instance_12 = new lib.make7_3();
	this.instance_12.setTransform(-2,-22.1);
	this.instance_12.alpha = 0.012;
	this.instance_12._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(13).to({_off:false},0).to({alpha:1},44).wait(98));

	// Слой 9
	this.instance_13 = new lib.make7_2();
	this.instance_13.setTransform(-73.6,-2.6);

	this.instance_14 = new lib.make7_1();
	this.instance_14.setTransform(117.4,-13);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_14},{t:this.instance_13}]}).wait(155));

	// Слой 7
	this.instance_15 = new lib.make7_10();
	this.instance_15.setTransform(45.4,-186.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(155));

	// Слой 1
	this.instance_16 = new lib.face_img();
	this.instance_16.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_16).wait(155));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-561.5,-300,1123,604.7), new cjs.Rectangle(-561.5,-300,1123,614.3), new cjs.Rectangle(-561.5,-300,1123,624), new cjs.Rectangle(-561.5,-300,1123,633.6), new cjs.Rectangle(-561.5,-300,1123,643.3), new cjs.Rectangle(-561.5,-300,1123,652.9), new cjs.Rectangle(-561.5,-300,1123,662.6), rect=new cjs.Rectangle(-561.5,-300,1123,600), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-561.5,-300,1123,613.5), new cjs.Rectangle(-561.5,-300,1123,627.6), new cjs.Rectangle(-561.5,-300,1123,600)];


(lib.animation7_14 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 8
	this.instance = new lib.kist2();
	this.instance.setTransform(214.5,144.9,0.529,0.529,-143.8);
	this.instance.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:27.6,y:113.8,alpha:1},9).wait(1));

	// Слой 4
	this.instance_1 = new lib.shadows1();
	this.instance_1.setTransform(-273.9,161.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({scaleX:1.39,scaleY:1.39,x:5,y:186.5},9).wait(1));

	// Слой 6
	this.instance_2 = new lib.shadows6();
	this.instance_2.setTransform(-273.9,49.3);

	this.instance_3 = new lib.pencil3();
	this.instance_3.setTransform(-302.9,-111.5);

	this.instance_4 = new lib.pencil2();
	this.instance_4.setTransform(315,-86.7);

	this.instance_5 = new lib.podvodka1_2();
	this.instance_5.setTransform(390.1,-83.6,0.637,0.637);

	this.instance_6 = new lib.podvodka1_1();
	this.instance_6.setTransform(360.4,-65.2,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2}]}).wait(10));

	// Слой 2
	this.instance_7 = new lib.podlogka_img();
	this.instance_7.setTransform(-345.1,-225);

	this.instance_8 = new lib.podlogka_img();
	this.instance_8.setTransform(276.9,-225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_8},{t:this.instance_7}]}).wait(10));

	// Слой 3
	this.instance_9 = new lib.eye2();
	this.instance_9.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(10));

	// Слой 9
	this.instance_10 = new lib.make7_2();
	this.instance_10.setTransform(-73.6,-2.6);

	this.instance_11 = new lib.make7_1();
	this.instance_11.setTransform(117.4,-13);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_11},{t:this.instance_10}]}).wait(10));

	// Слой 7
	this.instance_12 = new lib.make7_10();
	this.instance_12.setTransform(45.4,-186.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(10));

	// Слой 1
	this.instance_13 = new lib.face_img();
	this.instance_13.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation7_12 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_69 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(69).call(this.frame_69).wait(1));

	// Слой 8
	this.instance = new lib.kist2();
	this.instance.setTransform(51.6,136,0.529,0.529,-143.8);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:37.6},3).to({x:54.6},3).to({x:38.6},3).to({rotation:-53.8,x:-57.4,y:93},6).to({x:-13.4,y:18},11).to({x:27.6,y:79},10).to({x:-51.4},11).to({x:-3.4,y:127},10).to({x:261.8,y:187,alpha:0.012},11).to({_off:true},1).wait(1));

	// Слой 4
	this.instance_1 = new lib.shadows6();
	this.instance_1.setTransform(36,201.3,1.427,1.427);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(15).to({scaleX:1,scaleY:1,x:-273.9,y:49.3},11).wait(44));

	// Слой 6
	this.instance_2 = new lib.pencil3();
	this.instance_2.setTransform(-302.9,-111.5);

	this.instance_3 = new lib.pencil2();
	this.instance_3.setTransform(315,-86.7);

	this.instance_4 = new lib.shadows1();
	this.instance_4.setTransform(-273.9,161.5);

	this.instance_5 = new lib.podvodka1_2();
	this.instance_5.setTransform(390.1,-83.6,0.637,0.637);

	this.instance_6 = new lib.podvodka1_1();
	this.instance_6.setTransform(360.4,-65.2,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2}]}).wait(70));

	// Слой 2
	this.instance_7 = new lib.podlogka_img();
	this.instance_7.setTransform(-345.1,-225);

	this.instance_8 = new lib.podlogka_img();
	this.instance_8.setTransform(276.9,-225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_8},{t:this.instance_7}]}).wait(70));

	// Слой 3
	this.instance_9 = new lib.eye2();
	this.instance_9.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(70));

	// Слой 10
	this.instance_10 = new lib.make7_2();
	this.instance_10.setTransform(-73.6,-2.6);
	this.instance_10.alpha = 0.012;
	this.instance_10._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(15).to({_off:false},0).to({alpha:1},42).wait(13));

	// Слой 9
	this.instance_11 = new lib.make7_1();
	this.instance_11.setTransform(117.4,-13);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(70));

	// Слой 7
	this.instance_12 = new lib.make7_10();
	this.instance_12.setTransform(45.4,-186.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(70));

	// Слой 1
	this.instance_13 = new lib.face_img();
	this.instance_13.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(70));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation7_10 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 8
	this.instance = new lib.kist2();
	this.instance.setTransform(214.5,144.9,0.529,0.529,-143.8);
	this.instance.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:51.6,y:136,alpha:1},9).wait(1));

	// Слой 4
	this.instance_1 = new lib.shadows6();
	this.instance_1.setTransform(-273.9,49.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({scaleX:1.43,scaleY:1.43,x:36,y:201.3},9).wait(1));

	// Слой 6
	this.instance_2 = new lib.pencil3();
	this.instance_2.setTransform(-302.9,-111.5);

	this.instance_3 = new lib.pencil2();
	this.instance_3.setTransform(315,-86.7);

	this.instance_4 = new lib.shadows1();
	this.instance_4.setTransform(-273.9,161.5);

	this.instance_5 = new lib.podvodka1_2();
	this.instance_5.setTransform(390.1,-83.6,0.637,0.637);

	this.instance_6 = new lib.podvodka1_1();
	this.instance_6.setTransform(360.4,-65.2,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2}]}).wait(10));

	// Слой 2
	this.instance_7 = new lib.podlogka_img();
	this.instance_7.setTransform(-345.1,-225);

	this.instance_8 = new lib.podlogka_img();
	this.instance_8.setTransform(276.9,-225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_8},{t:this.instance_7}]}).wait(10));

	// Слой 3
	this.instance_9 = new lib.eye2();
	this.instance_9.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(10));

	// Слой 9
	this.instance_10 = new lib.make7_1();
	this.instance_10.setTransform(117.4,-13);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(10));

	// Слой 7
	this.instance_11 = new lib.make7_10();
	this.instance_11.setTransform(45.4,-186.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(10));

	// Слой 1
	this.instance_12 = new lib.face_img();
	this.instance_12.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation7_8 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_89 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(89).call(this.frame_89).wait(1));

	// Слой 8
	this.instance = new lib.kist2();
	this.instance.setTransform(134.5,107,0.529,0.529,-143.8);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:121.5},2).to({x:129.5},2).to({x:63.5},3).to({x:49.5},2).to({x:59.5},2).to({rotation:-43.7,x:114.5,y:-6},7).to({x:250.5,y:-19},11).to({x:265.5,y:92},11).to({x:164.5,y:138},10).to({x:177.5,y:68},12).to({x:194.7,y:5.1},8).to({x:84.7,y:1.4},12).to({x:239.7,y:218.4,alpha:0.012},6).to({_off:true},1).wait(1));

	// Слой 4
	this.instance_1 = new lib.shadows24();
	this.instance_1.setTransform(43,177,1.308,1.308);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(11).to({y:278,alpha:0.012},7).to({_off:true},1).wait(71));

	// Слой 6
	this.instance_2 = new lib.pencil3();
	this.instance_2.setTransform(-302.9,-111.5);

	this.instance_3 = new lib.pencil2();
	this.instance_3.setTransform(315,-86.7);

	this.instance_4 = new lib.shadows1();
	this.instance_4.setTransform(-273.9,161.5);

	this.instance_5 = new lib.shadows6();
	this.instance_5.setTransform(-273.9,49.3);

	this.instance_6 = new lib.podvodka1_2();
	this.instance_6.setTransform(390.1,-83.6,0.637,0.637);

	this.instance_7 = new lib.podvodka1_1();
	this.instance_7.setTransform(360.4,-65.2,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2}]}).wait(90));

	// Слой 2
	this.instance_8 = new lib.podlogka_img();
	this.instance_8.setTransform(-345.1,-225);

	this.instance_9 = new lib.podlogka_img();
	this.instance_9.setTransform(276.9,-225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_9},{t:this.instance_8}]}).wait(90));

	// Слой 3
	this.instance_10 = new lib.eye2();
	this.instance_10.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(90));

	// Слой 9
	this.instance_11 = new lib.make7_1();
	this.instance_11.setTransform(117.4,-13);
	this.instance_11.alpha = 0.012;
	this.instance_11._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(18).to({_off:false},0).to({alpha:1},65).wait(7));

	// Слой 7
	this.instance_12 = new lib.make7_10();
	this.instance_12.setTransform(45.4,-186.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(90));

	// Слой 1
	this.instance_13 = new lib.face_img();
	this.instance_13.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(90));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-561.5,-300,1123,600.5), new cjs.Rectangle(-561.5,-300,1123,614.9), new cjs.Rectangle(-561.5,-300,1123,629.3), new cjs.Rectangle(-561.5,-300,1123,643.8), rect=new cjs.Rectangle(-561.5,-300,1123,600), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-561.5,-300,1123,628.2), new cjs.Rectangle(-561.5,-300,1123,600)];


(lib.animation7_6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 8
	this.instance = new lib.kist2();
	this.instance.setTransform(185.5,-98.8,0.529,0.529,-143.8);
	this.instance.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:134.5,y:107,alpha:1},9).wait(1));

	// Слой 4
	this.instance_1 = new lib.shadows24();
	this.instance_1.setTransform(351,119.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({scaleX:1.31,scaleY:1.31,x:43,y:177},9).wait(1));

	// Слой 6
	this.instance_2 = new lib.pencil3();
	this.instance_2.setTransform(-302.9,-111.5);

	this.instance_3 = new lib.pencil2();
	this.instance_3.setTransform(315,-86.7);

	this.instance_4 = new lib.shadows1();
	this.instance_4.setTransform(-273.9,161.5);

	this.instance_5 = new lib.shadows6();
	this.instance_5.setTransform(-273.9,49.3);

	this.instance_6 = new lib.podvodka1_2();
	this.instance_6.setTransform(390.1,-83.6,0.637,0.637);

	this.instance_7 = new lib.podvodka1_1();
	this.instance_7.setTransform(360.4,-65.2,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2}]}).wait(10));

	// Слой 2
	this.instance_8 = new lib.podlogka_img();
	this.instance_8.setTransform(-345.1,-225);

	this.instance_9 = new lib.podlogka_img();
	this.instance_9.setTransform(276.9,-225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_9},{t:this.instance_8}]}).wait(10));

	// Слой 3
	this.instance_10 = new lib.eye3();
	this.instance_10.setTransform(18,11);

	this.instance_11 = new lib.eye2();
	this.instance_11.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_10}]}).to({state:[{t:this.instance_11}]},9).wait(1));

	// Слой 7
	this.instance_12 = new lib.make7_10();
	this.instance_12.setTransform(45.4,-186.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(10));

	// Слой 1
	this.instance_13 = new lib.face_img();
	this.instance_13.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation7_4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_74 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(74).call(this.frame_74).wait(1));

	// Слой 4
	this.instance = new lib.pencil7();
	this.instance.setTransform(-63.5,-84.5,1.198,1.198,-45);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:211.5,y:-143.5},21).to({x:262.5,y:-135.4},5).to({x:327.5,y:-67.5},4).to({x:262.5,y:-135.4},4).to({x:211.5,y:-143.5},5).to({x:-63.5,y:-84.5},24).to({x:29.5,y:129.3,alpha:0.012},10).to({_off:true},1).wait(1));

	// Слой 6
	this.instance_1 = new lib.shadows24();
	this.instance_1.setTransform(351,119.5);

	this.instance_2 = new lib.pencil3();
	this.instance_2.setTransform(-302.9,-111.5);

	this.instance_3 = new lib.pencil2();
	this.instance_3.setTransform(315,-86.7);

	this.instance_4 = new lib.shadows1();
	this.instance_4.setTransform(-273.9,161.5);

	this.instance_5 = new lib.shadows6();
	this.instance_5.setTransform(-273.9,49.3);

	this.instance_6 = new lib.podvodka1_2();
	this.instance_6.setTransform(390.1,-83.6,0.637,0.637);

	this.instance_7 = new lib.podvodka1_1();
	this.instance_7.setTransform(360.4,-65.2,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1}]}).wait(75));

	// Слой 2
	this.instance_8 = new lib.podlogka_img();
	this.instance_8.setTransform(-345.1,-225);

	this.instance_9 = new lib.podlogka_img();
	this.instance_9.setTransform(276.9,-225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_9},{t:this.instance_8}]}).wait(75));

	// Слой 3
	this.instance_10 = new lib.eye3();
	this.instance_10.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(75));

	// Слой 7
	this.instance_11 = new lib.make7_10();
	this.instance_11.setTransform(45.4,-186.6);
	this.instance_11.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_11).to({alpha:1},63).wait(12));

	// Слой 1
	this.instance_12 = new lib.face_img();
	this.instance_12.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(75));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation7_2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 4
	this.instance = new lib.pencil7();
	this.instance.setTransform(-245.4,-111.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:1.2,scaleY:1.2,rotation:-45,x:-63.5,y:-84.5},9).wait(1));

	// Слой 6
	this.instance_1 = new lib.shadows24();
	this.instance_1.setTransform(351,119.5);

	this.instance_2 = new lib.pencil3();
	this.instance_2.setTransform(-302.9,-111.5);

	this.instance_3 = new lib.pencil2();
	this.instance_3.setTransform(315,-86.7);

	this.instance_4 = new lib.shadows1();
	this.instance_4.setTransform(-273.9,161.5);

	this.instance_5 = new lib.shadows6();
	this.instance_5.setTransform(-273.9,49.3);

	this.instance_6 = new lib.podvodka1_2();
	this.instance_6.setTransform(390.1,-83.6,0.637,0.637);

	this.instance_7 = new lib.podvodka1_1();
	this.instance_7.setTransform(360.4,-65.2,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1}]}).wait(10));

	// Слой 2
	this.instance_8 = new lib.podlogka_img();
	this.instance_8.setTransform(-345.1,-225);

	this.instance_9 = new lib.podlogka_img();
	this.instance_9.setTransform(276.9,-225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_9},{t:this.instance_8}]}).wait(10));

	// Слой 3
	this.instance_10 = new lib.eye3();
	this.instance_10.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(10));

	// Слой 1
	this.instance_11 = new lib.face_img();
	this.instance_11.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation6_34 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_59 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(59).call(this.frame_59).wait(1));

	// Слой 9
	this.instance = new lib.podvodka1_2();
	this.instance.setTransform(-44.1,98.4,0.864,0.864,128.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:68.4,y:19.4},12).to({x:223.4,y:40.4},19).to({x:277.4,y:52.4},10).to({x:316.4,y:45.4},8).to({y:178.3,alpha:0.012},9).to({_off:true},1).wait(1));

	// Слой 3
	this.instance_1 = new lib.eye1();
	this.instance_1.setTransform(18,11);

	this.instance_2 = new lib.eye3();
	this.instance_2.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1}]}).to({state:[{t:this.instance_2}]},59).wait(1));

	// Слой 4
	this.instance_3 = new lib.make1_7();
	this.instance_3.setTransform(57,-14);
	this.instance_3.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({alpha:1},49).wait(11));

	// Слой 2
	this.instance_4 = new lib.make6_7();
	this.instance_4.setTransform(108.4,18.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(60));

	// Слой 7
	this.instance_5 = new lib.make6_5();
	this.instance_5.setTransform(77.4,17.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(60));

	// Слой 8
	this.instance_6 = new lib.make6_6();
	this.instance_6.setTransform(63.4,17.4);

	this.instance_7 = new lib.make6_4();
	this.instance_7.setTransform(57,20.4);

	this.instance_8 = new lib.make6_4_1();
	this.instance_8.setTransform(57,20.4);
	this.instance_8.alpha = 0.012;

	this.instance_9 = new lib.make6_1();
	this.instance_9.setTransform(42.6,-26);

	this.instance_10 = new lib.make6_3();
	this.instance_10.setTransform(115.4,163);

	this.instance_11 = new lib.make6_2();
	this.instance_11.setTransform(-2,152);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6}]}).wait(60));

	// Слой 1
	this.instance_12 = new lib.face_img();
	this.instance_12.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(60));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation6_32 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 9
	this.instance = new lib.podvodka1_2();
	this.instance.setTransform(-228.5,-108.6,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:0.86,scaleY:0.86,rotation:128.5,x:-44.1,y:98.4},9).wait(1));

	// Слой 4
	this.instance_1 = new lib.podvodka1_1();
	this.instance_1.setTransform(-258.1,-90.2,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({_off:true},1).wait(9));

	// Слой 6
	this.instance_2 = new lib.podlogka();
	this.instance_2.setTransform(40.9,0);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({alpha:0.012},8).to({_off:true},1).wait(1));

	// Слой 3
	this.instance_3 = new lib.eye1();
	this.instance_3.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(10));

	// Слой 2
	this.instance_4 = new lib.make6_7();
	this.instance_4.setTransform(108.4,18.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(10));

	// Слой 7
	this.instance_5 = new lib.make6_5();
	this.instance_5.setTransform(77.4,17.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(10));

	// Слой 8
	this.instance_6 = new lib.make6_6();
	this.instance_6.setTransform(63.4,17.4);

	this.instance_7 = new lib.make6_4();
	this.instance_7.setTransform(57,20.4);

	this.instance_8 = new lib.make6_4_1();
	this.instance_8.setTransform(57,20.4);
	this.instance_8.alpha = 0.012;

	this.instance_9 = new lib.make6_1();
	this.instance_9.setTransform(42.6,-26);

	this.instance_10 = new lib.make6_3();
	this.instance_10.setTransform(115.4,163);

	this.instance_11 = new lib.make6_2();
	this.instance_11.setTransform(-2,152);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6}]}).wait(10));

	// Слой 1
	this.instance_12 = new lib.face_img();
	this.instance_12.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation6_30 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_149 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(149).call(this.frame_149).wait(1));

	// Слой 6
	this.instance = new lib.podvodka1_3();
	this.instance.setTransform(55.1,-28.4,0.88,0.88,135);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:0.77,scaleY:0.77,x:43.1,y:-39.4},4).to({scaleX:0.88,scaleY:0.88,x:39.1,y:-36.4},5).to({scaleX:0.77,scaleY:0.77,x:31.1,y:-44.4},4).to({scaleX:0.88,scaleY:0.88,x:61.1,y:-41.4},4).to({scaleX:0.77,scaleY:0.77,x:51.1,y:-51.4},4).to({scaleX:0.88,scaleY:0.88,x:135.1,y:-41.4},7).to({scaleX:0.73,scaleY:0.73,x:124.1,y:-52.6},3).to({scaleX:0.88,scaleY:0.88,x:149.1,y:-32.4},4).to({scaleX:0.73,scaleY:0.73,x:133.1,y:-47.6},3).to({scaleX:0.88,scaleY:0.88,x:156.1,y:-33.4},4).to({scaleX:0.73,scaleY:0.73,x:144.1,y:-45.6},3).to({scaleX:0.88,scaleY:0.88,x:200.1,y:-14.3},3).to({scaleX:0.73,scaleY:0.73,x:186.1,y:-29.5},3).to({scaleX:0.88,scaleY:0.88,x:218,y:-7.6},4).to({scaleX:0.73,scaleY:0.73,x:207.1,y:-20.6},3).to({scaleX:0.88,scaleY:0.88,x:241.1,y:-2.4},3).to({scaleX:0.73,scaleY:0.73,x:226.1,y:-15.6},3).to({scaleX:0.88,scaleY:0.88,x:291.1,y:-7.4},3).to({scaleX:0.73,scaleY:0.73,x:277.5,y:-21.6},3).to({scaleX:0.88,scaleY:0.88,x:322.1,y:-22.4},3).to({scaleX:0.73,scaleY:0.73,x:304.1,y:-35.6},3).to({scaleX:0.88,scaleY:0.88,x:326.1,y:3.6},2).to({scaleX:0.73,scaleY:0.73,x:313.1,y:-11.1},3).to({scaleX:0.88,scaleY:0.88,x:324.1,y:26.6},3).to({scaleX:0.73,scaleY:0.73,x:314.1,y:13.4},3).to({scaleX:0.88,scaleY:0.88,x:316.8,y:46.5},3).to({scaleX:0.73,scaleY:0.73,x:305.1,y:33.4},3).to({scaleX:0.88,scaleY:0.88,x:308.8,y:64.6},3).to({scaleX:0.73,scaleY:0.73,x:295.5,y:48.4},3).to({scaleX:0.88,scaleY:0.88,x:291.1,y:78.6},3).to({scaleX:0.73,scaleY:0.73,x:280.1,y:66.4},3).to({scaleX:0.88,scaleY:0.88,x:273.1,y:91.8},3).to({scaleX:0.73,scaleY:0.73,x:258.1,y:77.4},3).to({scaleX:0.88,scaleY:0.88,x:283.1,y:144.6},2).to({scaleX:0.78,scaleY:0.78,rotation:135.1,x:275.1,y:136.1},3).to({scaleX:0.88,scaleY:0.88,rotation:135,x:284.1,y:187.6},3).to({scaleX:0.73,scaleY:0.73,x:269.1,y:174.4},3).to({scaleX:0.88,scaleY:0.88,x:247.1,y:213.6},3).to({scaleX:0.73,scaleY:0.73,x:233.1,y:203.4},3).to({scaleX:0.88,scaleY:0.88,x:220.1,y:222.6},3).to({scaleX:0.73,scaleY:0.73,x:208.1,y:210.4},3).to({scaleX:0.88,scaleY:0.88,x:193.1,y:220.6},3).to({scaleX:0.73,scaleY:0.73,x:180.1,y:209.4},3).to({scaleX:0.88,scaleY:0.88,x:147.1,y:207.6},3).to({scaleX:0.73,scaleY:0.73,x:133.1,y:194.4},3).to({x:103.1,y:239.4,alpha:0.012},2).to({_off:true},1).wait(1));

	// Слой 9
	this.instance_1 = new lib.podvodka1_2();
	this.instance_1.setTransform(-228.5,-108.6,0.637,0.637);

	this.instance_2 = new lib.podvodka1_1();
	this.instance_2.setTransform(-258.1,-90.2,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2},{t:this.instance_1}]}).wait(150));

	// Слой 4
	this.instance_3 = new lib.podlogka_img();
	this.instance_3.setTransform(-345.1,-225);

	this.instance_4 = new lib.podlogka_img();
	this.instance_4.setTransform(276.9,-225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_4},{t:this.instance_3}]}).wait(150));

	// Слой 3
	this.instance_5 = new lib.eye1();
	this.instance_5.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(150));

	// Слой 2
	this.instance_6 = new lib.make6_7();
	this.instance_6.setTransform(108.4,18.4);
	this.instance_6.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_6).to({alpha:1},146).wait(4));

	// Слой 7
	this.instance_7 = new lib.make6_5();
	this.instance_7.setTransform(77.4,17.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(150));

	// Слой 8
	this.instance_8 = new lib.make6_6();
	this.instance_8.setTransform(63.4,17.4);

	this.instance_9 = new lib.make6_4();
	this.instance_9.setTransform(57,20.4);

	this.instance_10 = new lib.make6_4_1();
	this.instance_10.setTransform(57,20.4);
	this.instance_10.alpha = 0.012;

	this.instance_11 = new lib.make6_1();
	this.instance_11.setTransform(42.6,-26);

	this.instance_12 = new lib.make6_3();
	this.instance_12.setTransform(115.4,163);

	this.instance_13 = new lib.make6_2();
	this.instance_13.setTransform(-2,152);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8}]}).wait(150));

	// Слой 1
	this.instance_14 = new lib.face_img();
	this.instance_14.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(150));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-561.5,-300,1123,606), rect=new cjs.Rectangle(-561.5,-300,1123,600), rect, rect, rect, new cjs.Rectangle(-561.5,-300,1123,603.5), new cjs.Rectangle(-561.5,-300,1123,615), new cjs.Rectangle(-561.5,-300,1123,605.8), rect=new cjs.Rectangle(-561.5,-300,1123,600), rect, rect, new cjs.Rectangle(-561.5,-300,1123,604.4), new cjs.Rectangle(-561.5,-300,1123,613), new cjs.Rectangle(-561.5,-300,1123,604.1), rect=new cjs.Rectangle(-561.5,-300,1123,600), rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-561.5,-300,1123,616.5), new cjs.Rectangle(-561.5,-300,1123,600)];


(lib.animation6_28 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 6
	this.instance = new lib.podvodka1_3();
	this.instance.setTransform(367.1,-3.6,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:0.88,scaleY:0.88,rotation:135,x:55.1,y:-28.4},9).wait(1));

	// Слой 2
	this.instance_1 = new lib.podvodka1_1();
	this.instance_1.setTransform(-258.1,-90.2,0.637,0.637);

	this.instance_2 = new lib.podvodka1_1();
	this.instance_2.setTransform(337.4,14.8,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2},{t:this.instance_1}]}).to({state:[]},1).wait(9));

	// Слой 9
	this.instance_3 = new lib.podvodka1_2();
	this.instance_3.setTransform(-228.5,-108.6,0.637,0.637);

	this.instance_4 = new lib.podvodka1_1();
	this.instance_4.setTransform(-258.1,-90.2,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_4},{t:this.instance_3}]}).wait(10));

	// Слой 4
	this.instance_5 = new lib.podlogka_img();
	this.instance_5.setTransform(-345.1,-225);

	this.instance_6 = new lib.podlogka_img();
	this.instance_6.setTransform(276.9,-225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_6},{t:this.instance_5}]}).wait(10));

	// Слой 3
	this.instance_7 = new lib.eye1();
	this.instance_7.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(10));

	// Слой 7
	this.instance_8 = new lib.make6_5();
	this.instance_8.setTransform(77.4,17.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(10));

	// Слой 8
	this.instance_9 = new lib.make6_6();
	this.instance_9.setTransform(63.4,17.4);

	this.instance_10 = new lib.make6_4();
	this.instance_10.setTransform(57,20.4);

	this.instance_11 = new lib.make6_4_1();
	this.instance_11.setTransform(57,20.4);
	this.instance_11.alpha = 0.012;

	this.instance_12 = new lib.make6_1();
	this.instance_12.setTransform(42.6,-26);

	this.instance_13 = new lib.make6_3();
	this.instance_13.setTransform(115.4,163);

	this.instance_14 = new lib.make6_2();
	this.instance_14.setTransform(-2,152);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9}]}).wait(10));

	// Слой 1
	this.instance_15 = new lib.face_img();
	this.instance_15.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation6_26 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_129 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(129).call(this.frame_129).wait(1));

	// Слой 4
	this.instance = new lib.podvodka1_2();
	this.instance.setTransform(-50.1,42.4,0.864,0.864,128.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:0.9,y:-30.6},10).to({x:-7.1,y:33.4},4).to({x:12.9,y:-34.6},4).to({x:55.9,y:-45.6},5).to({x:31.9,y:18.4},5).to({x:76.9,y:-50.6},5).to({x:149.4,y:-46.6},4).to({x:115.4,y:5.4},5).to({x:164.4,y:-35.6},5).to({x:207.4,y:-18},4).to({x:173.4,y:22},4).to({x:257.4,y:20},5).to({x:242.4,y:61},5).to({x:322.4,y:32},5).to({x:327.4,y:-49},4).to({x:269.4,y:17},4).to({x:232.4,y:100.8},4).to({x:278.4,y:136.4},4).to({x:212.4,y:128.4},4).to({x:283.1,y:146.1},4).to({x:257.6,y:199.1},4).to({x:178.1,y:146.1},4).to({x:242.1,y:211.1},4).to({x:172.1,y:202.1},4).to({x:130.1,y:153.1},4).to({x:170.1,y:208.1},4).to({x:88.1,y:159},5).to({scaleX:0.64,scaleY:0.64,rotation:0,x:-228.5,y:-108.6},6).wait(1));

	// Слой 6
	this.instance_1 = new lib.podvodka1_1();
	this.instance_1.setTransform(-258.1,-90.2,0.637,0.637);

	this.instance_2 = new lib.podvodka1_3();
	this.instance_2.setTransform(367.1,-3.6,0.637,0.637);

	this.instance_3 = new lib.podvodka1_1();
	this.instance_3.setTransform(337.4,14.8,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_3},{t:this.instance_2},{t:this.instance_1}]}).wait(130));

	// Слой 2
	this.instance_4 = new lib.podlogka_img();
	this.instance_4.setTransform(-345.1,-225);

	this.instance_5 = new lib.podlogka_img();
	this.instance_5.setTransform(276.9,-225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_5},{t:this.instance_4}]}).wait(130));

	// Слой 3
	this.instance_6 = new lib.eye1();
	this.instance_6.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(130));

	// Слой 7
	this.instance_7 = new lib.make6_5();
	this.instance_7.setTransform(77.4,17.4);
	this.instance_7.alpha = 0.012;
	this.instance_7._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(10).to({_off:false},0).to({alpha:1},113).wait(7));

	// Слой 8
	this.instance_8 = new lib.make6_6();
	this.instance_8.setTransform(63.4,17.4);

	this.instance_9 = new lib.make6_4();
	this.instance_9.setTransform(57,20.4);

	this.instance_10 = new lib.make6_4_1();
	this.instance_10.setTransform(57,20.4);
	this.instance_10.alpha = 0.012;

	this.instance_11 = new lib.make6_1();
	this.instance_11.setTransform(42.6,-26);

	this.instance_12 = new lib.make6_3();
	this.instance_12.setTransform(115.4,163);

	this.instance_13 = new lib.make6_2();
	this.instance_13.setTransform(-2,152);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8}]}).wait(130));

	// Слой 1
	this.instance_14 = new lib.face_img();
	this.instance_14.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(130));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation6_24 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 4
	this.instance = new lib.podvodka1_2();
	this.instance.setTransform(-228.5,-108.6,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:0.86,scaleY:0.86,rotation:128.5,x:-50.1,y:42.4},9).wait(1));

	// Слой 6
	this.instance_1 = new lib.podvodka1_1();
	this.instance_1.setTransform(-258.1,-90.2,0.637,0.637);

	this.instance_2 = new lib.podvodka1_3();
	this.instance_2.setTransform(367.1,-3.6,0.637,0.637);

	this.instance_3 = new lib.podvodka1_1();
	this.instance_3.setTransform(337.4,14.8,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_3},{t:this.instance_2},{t:this.instance_1}]}).wait(10));

	// Слой 2
	this.instance_4 = new lib.podlogka_img();
	this.instance_4.setTransform(-345.1,-225);

	this.instance_5 = new lib.podlogka_img();
	this.instance_5.setTransform(276.9,-225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_5},{t:this.instance_4}]}).wait(10));

	// Слой 3
	this.instance_6 = new lib.eye2();
	this.instance_6.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(10));

	// Слой 8
	this.instance_7 = new lib.make6_6();
	this.instance_7.setTransform(63.4,17.4);

	this.instance_8 = new lib.make6_4();
	this.instance_8.setTransform(57,20.4);

	this.instance_9 = new lib.make6_4_1();
	this.instance_9.setTransform(57,20.4);
	this.instance_9.alpha = 0.012;

	this.instance_10 = new lib.make6_1();
	this.instance_10.setTransform(42.6,-26);

	this.instance_11 = new lib.make6_3();
	this.instance_11.setTransform(115.4,163);

	this.instance_12 = new lib.make6_2();
	this.instance_12.setTransform(-2,152);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7}]}).wait(10));

	// Слой 1
	this.instance_13 = new lib.face_img();
	this.instance_13.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation6_22 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_149 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(149).call(this.frame_149).wait(1));

	// Слой 4
	this.instance = new lib.pencil8();
	this.instance.setTransform(-51,39.5,1.17,1.17,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:16,y:-39.9},12).to({x:137,y:-63.7},14).to({x:275,y:-21.7},14).to({x:340,y:-61.7},9).to({x:352,y:9.3},10).to({x:266,y:78.8},10).to({x:118,y:40.8},14).to({x:-9,y:93.8},13).to({x:-15,y:155.3},2).to({x:30,y:185.6},9).to({x:99,y:153.3},9).to({x:240,y:219.3},15).to({x:309,y:168.3},6).to({x:275,y:95.3},5).to({x:331,y:208.3,alpha:0.012},6).to({_off:true},1).wait(1));

	// Слой 6
	this.instance_1 = new lib.podvodka1_2();
	this.instance_1.setTransform(-228.5,-108.6,0.637,0.637);

	this.instance_2 = new lib.podvodka1_1();
	this.instance_2.setTransform(-258.1,-90.2,0.637,0.637);

	this.instance_3 = new lib.podvodka1_3();
	this.instance_3.setTransform(367.1,-3.6,0.637,0.637);

	this.instance_4 = new lib.podvodka1_1();
	this.instance_4.setTransform(337.4,14.8,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1}]}).wait(150));

	// Слой 2
	this.instance_5 = new lib.podlogka_img();
	this.instance_5.setTransform(-345.1,-225);

	this.instance_6 = new lib.podlogka_img();
	this.instance_6.setTransform(276.9,-225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_6},{t:this.instance_5}]}).wait(150));

	// Слой 3
	this.instance_7 = new lib.eye2();
	this.instance_7.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(150));

	// Слой 7
	this.instance_8 = new lib.make6_6();
	this.instance_8.setTransform(63.4,17.4);
	this.instance_8.alpha = 0.012;
	this.instance_8._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(12).to({_off:false},0).to({alpha:1},130).wait(8));

	// Слой 8
	this.instance_9 = new lib.make6_4();
	this.instance_9.setTransform(57,20.4);

	this.instance_10 = new lib.make6_4_1();
	this.instance_10.setTransform(57,20.4);
	this.instance_10.alpha = 0.012;

	this.instance_11 = new lib.make6_1();
	this.instance_11.setTransform(42.6,-26);

	this.instance_12 = new lib.make6_3();
	this.instance_12.setTransform(115.4,163);

	this.instance_13 = new lib.make6_2();
	this.instance_13.setTransform(-2,152);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9}]}).wait(150));

	// Слой 1
	this.instance_14 = new lib.face_img();
	this.instance_14.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(150));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation6_20 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 4
	this.instance = new lib.pencil8();
	this.instance.setTransform(-302.9,-111.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:1.17,scaleY:1.17,rotation:-60,x:-51,y:39.5},9).wait(1));

	// Слой 6
	this.instance_1 = new lib.podvodka1_2();
	this.instance_1.setTransform(-228.5,-108.6,0.637,0.637);

	this.instance_2 = new lib.podvodka1_1();
	this.instance_2.setTransform(-258.1,-90.2,0.637,0.637);

	this.instance_3 = new lib.podvodka1_3();
	this.instance_3.setTransform(367.1,-3.6,0.637,0.637);

	this.instance_4 = new lib.podvodka1_1();
	this.instance_4.setTransform(337.4,14.8,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1}]}).wait(10));

	// Слой 2
	this.instance_5 = new lib.podlogka_img();
	this.instance_5.setTransform(-345.1,-225);

	this.instance_6 = new lib.podlogka_img();
	this.instance_6.setTransform(276.9,-225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_6},{t:this.instance_5}]}).wait(10));

	// Слой 3
	this.instance_7 = new lib.eye2();
	this.instance_7.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(10));

	// Слой 8
	this.instance_8 = new lib.make6_4();
	this.instance_8.setTransform(57,20.4);

	this.instance_9 = new lib.make6_4_1();
	this.instance_9.setTransform(57,20.4);
	this.instance_9.alpha = 0.012;

	this.instance_10 = new lib.make6_1();
	this.instance_10.setTransform(42.6,-26);

	this.instance_11 = new lib.make6_3();
	this.instance_11.setTransform(115.4,163);

	this.instance_12 = new lib.make6_2();
	this.instance_12.setTransform(-2,152);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8}]}).wait(10));

	// Слой 1
	this.instance_13 = new lib.face_img();
	this.instance_13.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation6_18 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_139 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(139).call(this.frame_139).wait(1));

	// Слой 7
	this.instance = new lib.kist2();
	this.instance.setTransform(85.5,165.4,0.529,0.529,-143.8);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:97.5},2).to({x:84.5},2).to({x:92.5},3).to({rotation:-46.7,x:-24.5,y:56.1},7).to({x:-13.5,y:-7.9},10).to({x:31.5,y:-19.9},10).to({x:52.5,y:92.1},10).to({x:4.5,y:79.8},10).to({x:11.5,y:25.8},11).to({x:-10.5,y:140.8},10).to({x:68.5,y:135.8},11).to({x:160.5,y:142.8},11).to({x:224.5,y:29.8},9).to({x:105.1,y:-31.2},9).to({x:132.1,y:58.8},10).to({x:116.1,y:161.1},8).to({x:187.1,y:199.8,alpha:0.012},5).to({_off:true},1).wait(1));

	// Слой 4
	this.instance_1 = new lib.shadows28();
	this.instance_1.setTransform(11,225.5,1.416,1.416);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(14).to({y:339.5,alpha:0.012},10).to({_off:true},1).wait(115));

	// Слой 6
	this.instance_2 = new lib.podvodka1_2();
	this.instance_2.setTransform(-228.5,-108.6,0.637,0.637);

	this.instance_3 = new lib.podvodka1_1();
	this.instance_3.setTransform(-258.1,-90.2,0.637,0.637);

	this.instance_4 = new lib.pencil8();
	this.instance_4.setTransform(-302.9,-111.5);

	this.instance_5 = new lib.podvodka1_3();
	this.instance_5.setTransform(367.1,-3.6,0.637,0.637);

	this.instance_6 = new lib.podvodka1_1();
	this.instance_6.setTransform(337.4,14.8,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2}]}).wait(140));

	// Слой 2
	this.instance_7 = new lib.podlogka_img();
	this.instance_7.setTransform(-345.1,-225);

	this.instance_8 = new lib.podlogka_img();
	this.instance_8.setTransform(276.9,-225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_8},{t:this.instance_7}]}).wait(140));

	// Слой 3
	this.instance_9 = new lib.eye2();
	this.instance_9.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(140));

	// Слой 10
	this.instance_10 = new lib.make6_4();
	this.instance_10.setTransform(57,20.4);
	this.instance_10.alpha = 0.012;
	this.instance_10._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(14).to({_off:false},0).to({alpha:1},111).wait(15));

	// Слой 9
	this.instance_11 = new lib.make6_4_1();
	this.instance_11.setTransform(57,20.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(78).to({alpha:0.012},47).wait(15));

	// Слой 8
	this.instance_12 = new lib.make6_1();
	this.instance_12.setTransform(42.6,-26);

	this.instance_13 = new lib.make6_3();
	this.instance_13.setTransform(115.4,163);

	this.instance_14 = new lib.make6_2();
	this.instance_14.setTransform(-2,152);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_14},{t:this.instance_13},{t:this.instance_12}]}).wait(140));

	// Слой 1
	this.instance_15 = new lib.face_img();
	this.instance_15.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(140));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-561.5,-300,1123,608.1), new cjs.Rectangle(-561.5,-300,1123,619.5), new cjs.Rectangle(-561.5,-300,1123,630.9), new cjs.Rectangle(-561.5,-300,1123,642.3), new cjs.Rectangle(-561.5,-300,1123,653.7), new cjs.Rectangle(-561.5,-300,1123,665.1), new cjs.Rectangle(-561.5,-300,1123,676.5), new cjs.Rectangle(-561.5,-300,1123,687.9), new cjs.Rectangle(-561.5,-300,1123,699.3), new cjs.Rectangle(-561.5,-300,1123,710.7), rect=new cjs.Rectangle(-561.5,-300,1123,600), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-561.5,-300,1123,606.6), new cjs.Rectangle(-561.5,-300,1123,600)];


(lib.animation6_16 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_174 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(174).call(this.frame_174).wait(1));

	// Слой 7
	this.instance = new lib.kist2();
	this.instance.setTransform(30.5,104.5,0.529,0.529,-143.8);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:11.5},3).to({x:28.5},3).to({x:14.5},3).to({rotation:-38.8,x:-21.5,y:76.5},16).to({x:4.5,y:-5.5},13).to({x:85.5,y:99.5},12).to({x:95.5,y:-22.5},13).to({x:178.5,y:76.5},13).to({x:298.5,y:-2.5},13).to({x:165.5,y:0.9},13).to({x:9.5,y:162.9},11).to({x:71.5,y:138.9},12).to({x:194.5,y:198.9},11).to({x:259.5,y:162.9},10).to({x:175,y:130.9},12).to({x:89,y:155.9},11).to({rotation:-143.8,x:85.5,y:165.4},5).wait(1));

	// Слой 4
	this.instance_1 = new lib.shadows28();
	this.instance_1.setTransform(11,170.5,1.416,1.416);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(9).to({y:225.5},16).wait(150));

	// Слой 6
	this.instance_2 = new lib.podvodka1_2();
	this.instance_2.setTransform(-228.5,-108.6,0.637,0.637);

	this.instance_3 = new lib.podvodka1_1();
	this.instance_3.setTransform(-258.1,-90.2,0.637,0.637);

	this.instance_4 = new lib.pencil8();
	this.instance_4.setTransform(-302.9,-111.5);

	this.instance_5 = new lib.podvodka1_3();
	this.instance_5.setTransform(367.1,-3.6,0.637,0.637);

	this.instance_6 = new lib.podvodka1_1();
	this.instance_6.setTransform(337.4,14.8,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2}]}).wait(175));

	// Слой 2
	this.instance_7 = new lib.podlogka_img();
	this.instance_7.setTransform(-345.1,-225);

	this.instance_8 = new lib.podlogka_img();
	this.instance_8.setTransform(276.9,-225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_8},{t:this.instance_7}]}).wait(175));

	// Слой 3
	this.instance_9 = new lib.eye2();
	this.instance_9.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(175));

	// Слой 9
	this.instance_10 = new lib.make6_4_1();
	this.instance_10.setTransform(57,20.4);
	this.instance_10.alpha = 0.012;
	this.instance_10._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(25).to({_off:false},0).to({alpha:1},144).wait(6));

	// Слой 8
	this.instance_11 = new lib.make6_1();
	this.instance_11.setTransform(42.6,-26);

	this.instance_12 = new lib.make6_3();
	this.instance_12.setTransform(115.4,163);

	this.instance_13 = new lib.make6_2();
	this.instance_13.setTransform(-2,152);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_13},{t:this.instance_12},{t:this.instance_11}]}).wait(175));

	// Слой 1
	this.instance_14 = new lib.face_img();
	this.instance_14.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(175));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-561.5,-300,1123,601.8), new cjs.Rectangle(-561.5,-300,1123,607.3), new cjs.Rectangle(-561.5,-300,1123,612.9), new cjs.Rectangle(-561.5,-300,1123,609.1), new cjs.Rectangle(-561.5,-300,1123,605.5), new cjs.Rectangle(-561.5,-300,1123,601.9), rect=new cjs.Rectangle(-561.5,-300,1123,600), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation6_14 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 7
	this.instance = new lib.kist2();
	this.instance.setTransform(167.5,123.5,0.529,0.529,-143.8);
	this.instance.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:30.5,y:104.5,alpha:1},9).wait(1));

	// Слой 4
	this.instance_1 = new lib.shadows28();
	this.instance_1.setTransform(-273.9,161.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({scaleX:1.42,scaleY:1.42,x:11,y:170.5},9).wait(1));

	// Слой 6
	this.instance_2 = new lib.podvodka1_2();
	this.instance_2.setTransform(-228.5,-108.6,0.637,0.637);

	this.instance_3 = new lib.podvodka1_1();
	this.instance_3.setTransform(-258.1,-90.2,0.637,0.637);

	this.instance_4 = new lib.pencil8();
	this.instance_4.setTransform(-302.9,-111.5);

	this.instance_5 = new lib.podvodka1_3();
	this.instance_5.setTransform(367.1,-3.6,0.637,0.637);

	this.instance_6 = new lib.podvodka1_1();
	this.instance_6.setTransform(337.4,14.8,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2}]}).wait(10));

	// Слой 2
	this.instance_7 = new lib.podlogka_img();
	this.instance_7.setTransform(-345.1,-225);

	this.instance_8 = new lib.podlogka_img();
	this.instance_8.setTransform(276.9,-225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_8},{t:this.instance_7}]}).wait(10));

	// Слой 3
	this.instance_9 = new lib.eye3();
	this.instance_9.setTransform(18,11);

	this.instance_10 = new lib.eye2();
	this.instance_10.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_9}]}).to({state:[{t:this.instance_10}]},9).wait(1));

	// Слой 8
	this.instance_11 = new lib.make6_1();
	this.instance_11.setTransform(42.6,-26);

	this.instance_12 = new lib.make6_3();
	this.instance_12.setTransform(115.4,163);

	this.instance_13 = new lib.make6_2();
	this.instance_13.setTransform(-2,152);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_13},{t:this.instance_12},{t:this.instance_11}]}).wait(10));

	// Слой 1
	this.instance_14 = new lib.face_img();
	this.instance_14.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation6_12 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_89 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(89).call(this.frame_89).wait(1));

	// Слой 7
	this.instance = new lib.gubka();
	this.instance.setTransform(32.5,210.5,0.479,0.479,15);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:0.42,scaleY:0.42,x:55.5},3).to({scaleX:0.48,scaleY:0.48},3).to({scaleX:0.41,scaleY:0.41},3).to({scaleX:0.48,scaleY:0.48,x:-139.5,y:43.5},4).to({x:-78.5,y:-44.6},10).to({x:55.5,y:-78.6},8).to({x:62.5,y:-128.8},8).to({x:183.5},10).to({x:177.5,y:-57.4},10).to({x:96.5,y:-81.4},8).to({x:-35.5,y:65.5},3).to({x:-133.5,y:49.9},10).to({x:-16.5,y:204.9,alpha:0.012},8).to({_off:true},1).wait(1));

	// Слой 4
	this.instance_1 = new lib.blesk3();
	this.instance_1.setTransform(76.7,174.7,1.101,1.101);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(9).to({y:305.6,alpha:0.012},6).to({_off:true},1).wait(74));

	// Слой 6
	this.instance_2 = new lib.podvodka1_2();
	this.instance_2.setTransform(-228.5,-108.6,0.637,0.637);

	this.instance_3 = new lib.podvodka1_1();
	this.instance_3.setTransform(-258.1,-90.2,0.637,0.637);

	this.instance_4 = new lib.pencil8();
	this.instance_4.setTransform(-302.9,-111.5);

	this.instance_5 = new lib.shadows28();
	this.instance_5.setTransform(-273.9,161.5);

	this.instance_6 = new lib.podvodka1_3();
	this.instance_6.setTransform(367.1,-3.6,0.637,0.637);

	this.instance_7 = new lib.podvodka1_1();
	this.instance_7.setTransform(337.4,14.8,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2}]}).wait(90));

	// Слой 2
	this.instance_8 = new lib.podlogka_img();
	this.instance_8.setTransform(-345.1,-225);

	this.instance_9 = new lib.podlogka_img();
	this.instance_9.setTransform(276.9,-225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_9},{t:this.instance_8}]}).wait(90));

	// Слой 3
	this.instance_10 = new lib.eye3();
	this.instance_10.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(90));

	// Слой 9
	this.instance_11 = new lib.make6_1();
	this.instance_11.setTransform(42.6,-26);
	this.instance_11.alpha = 0.012;
	this.instance_11._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(13).to({_off:false},0).to({alpha:1},67).wait(10));

	// Слой 8
	this.instance_12 = new lib.make6_3();
	this.instance_12.setTransform(115.4,163);

	this.instance_13 = new lib.make6_2();
	this.instance_13.setTransform(-2,152);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_13},{t:this.instance_12}]}).wait(90));

	// Слой 1
	this.instance_14 = new lib.face_img();
	this.instance_14.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(90));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-561.5,-300,1123,615.5), new cjs.Rectangle(-561.5,-300,1123,637.3), new cjs.Rectangle(-561.5,-300,1123,659.1), new cjs.Rectangle(-561.5,-300,1123,681), rect=new cjs.Rectangle(-561.5,-300,1123,600), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation6_10 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 7
	this.instance = new lib.gubka();
	this.instance.setTransform(-163.5,121.3,0.479,0.479,15);
	this.instance.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:32.5,y:210.5,alpha:1},9).wait(1));

	// Слой 4
	this.instance_1 = new lib.blesk3();
	this.instance_1.setTransform(357.5,154.2,0.841,0.841);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({scaleX:1.1,scaleY:1.1,x:76.7,y:174.7},9).wait(1));

	// Слой 6
	this.instance_2 = new lib.podvodka1_2();
	this.instance_2.setTransform(-228.5,-108.6,0.637,0.637);

	this.instance_3 = new lib.podvodka1_1();
	this.instance_3.setTransform(-258.1,-90.2,0.637,0.637);

	this.instance_4 = new lib.pencil8();
	this.instance_4.setTransform(-302.9,-111.5);

	this.instance_5 = new lib.shadows28();
	this.instance_5.setTransform(-273.9,161.5);

	this.instance_6 = new lib.podvodka1_3();
	this.instance_6.setTransform(367.1,-3.6,0.637,0.637);

	this.instance_7 = new lib.podvodka1_1();
	this.instance_7.setTransform(337.4,14.8,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2}]}).wait(10));

	// Слой 2
	this.instance_8 = new lib.podlogka_img();
	this.instance_8.setTransform(-345.1,-225);

	this.instance_9 = new lib.podlogka_img();
	this.instance_9.setTransform(276.9,-225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_9},{t:this.instance_8}]}).wait(10));

	// Слой 3
	this.instance_10 = new lib.eye3();
	this.instance_10.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(10));

	// Слой 8
	this.instance_11 = new lib.make6_3();
	this.instance_11.setTransform(115.4,163);

	this.instance_12 = new lib.make6_2();
	this.instance_12.setTransform(-2,152);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_12},{t:this.instance_11}]}).wait(10));

	// Слой 1
	this.instance_13 = new lib.face_img();
	this.instance_13.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation6_8 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_62 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(62).call(this.frame_62).wait(1));

	// Слой 7
	this.instance = new lib.kist2();
	this.instance.setTransform(-29.5,91,0.529,0.529,-143.8);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:-42.5},3).to({x:-31.5},3).to({x:-42.5},3).to({rotation:-53.8,x:201.5,y:218.9},10).to({x:188.7,y:198.9},5).to({x:210.7,y:195.3},6).to({x:226.7,y:230.3},6).to({x:196.7,y:226.3},6).to({y:213.3},8).to({rotation:-23.8,x:376.7,y:326.3,alpha:0.012},11).to({_off:true},1).wait(1));

	// Слой 4
	this.instance_1 = new lib.shadows6();
	this.instance_1.setTransform(-114,157.2,1.348,1.348);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(9).to({y:259.2,alpha:0.012},9).to({_off:true},1).wait(44));

	// Слой 6
	this.instance_2 = new lib.podvodka1_2();
	this.instance_2.setTransform(-228.5,-108.6,0.637,0.637);

	this.instance_3 = new lib.podvodka1_1();
	this.instance_3.setTransform(-258.1,-90.2,0.637,0.637);

	this.instance_4 = new lib.pencil8();
	this.instance_4.setTransform(-302.9,-111.5);

	this.instance_5 = new lib.shadows28();
	this.instance_5.setTransform(-273.9,161.5);

	this.instance_6 = new lib.blesk3();
	this.instance_6.setTransform(357.5,154.2,0.841,0.841);

	this.instance_7 = new lib.podvodka1_3();
	this.instance_7.setTransform(367.1,-3.6,0.637,0.637);

	this.instance_8 = new lib.podvodka1_1();
	this.instance_8.setTransform(337.4,14.8,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2}]}).wait(63));

	// Слой 2
	this.instance_9 = new lib.podlogka_img();
	this.instance_9.setTransform(-345.1,-225);

	this.instance_10 = new lib.podlogka_img();
	this.instance_10.setTransform(276.9,-225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_10},{t:this.instance_9}]}).wait(63));

	// Слой 3
	this.instance_11 = new lib.eye3();
	this.instance_11.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(63));

	// Слой 9
	this.instance_12 = new lib.make6_3();
	this.instance_12.setTransform(115.4,163);
	this.instance_12.alpha = 0.012;
	this.instance_12._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(19).to({_off:false},0).to({alpha:1},32).wait(12));

	// Слой 8
	this.instance_13 = new lib.make6_2();
	this.instance_13.setTransform(-2,152);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(63));

	// Слой 1
	this.instance_14 = new lib.face_img();
	this.instance_14.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(63));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-561.5,-300,1123,604.3), new cjs.Rectangle(-561.5,-300,1123,615.6), new cjs.Rectangle(-561.5,-300,1123,627), new cjs.Rectangle(-561.5,-300,1123,617.6), new cjs.Rectangle(-561.5,-300,1123,613.4), new cjs.Rectangle(-561.5,-300,1123,609.4), new cjs.Rectangle(-561.5,-300,1123,605.4), new cjs.Rectangle(-561.5,-300,1123,601.4), rect=new cjs.Rectangle(-561.5,-300,1123,600), rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-561.5,-300,1123,605.4), new cjs.Rectangle(-561.5,-300,1123,611.3), new cjs.Rectangle(-561.5,-300,1123,617.1), new cjs.Rectangle(-561.5,-300,1123,622.9), new cjs.Rectangle(-561.5,-300,1123,629), new cjs.Rectangle(-561.5,-300,1123,628.1), new cjs.Rectangle(-561.5,-300,1123,627.4), new cjs.Rectangle(-561.5,-300,1123,626.7), new cjs.Rectangle(-561.5,-300,1123,626.1), new cjs.Rectangle(-561.5,-300,1123,625.4), new cjs.Rectangle(-561.5,-300,1123,625), new cjs.Rectangle(-561.5,-300,1123,623.1), new cjs.Rectangle(-561.5,-300,1123,621.5), new cjs.Rectangle(-561.5,-300,1123,619.9), new cjs.Rectangle(-561.5,-300,1123,618.2), new cjs.Rectangle(-561.5,-300,1123,616.6), new cjs.Rectangle(-561.5,-300,1123,615), new cjs.Rectangle(-561.5,-300,1123,613.4), new cjs.Rectangle(-561.5,-300,1123,612), new cjs.Rectangle(-561.5,-300,1123,625.4), new cjs.Rectangle(-561.5,-300,1123,638.8), new cjs.Rectangle(-561.5,-300,1123,651.9), new cjs.Rectangle(-561.5,-300,1123,664.8), new cjs.Rectangle(-561.5,-300,1123,677.5), new cjs.Rectangle(-561.5,-300,1123,689.8), new cjs.Rectangle(-561.5,-300,1123,702), new cjs.Rectangle(-561.5,-300,1123,713.8), new cjs.Rectangle(-561.5,-300,1123,725.4), new cjs.Rectangle(-561.5,-300,1123,736.7), new cjs.Rectangle(-561.5,-300,1123,747.8), new cjs.Rectangle(-561.5,-300,1123,600)];


(lib.animation6_6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 7
	this.instance = new lib.kist2();
	this.instance.setTransform(64.5,109.2,0.529,0.529,-143.8);
	this.instance.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:-29.5,y:91,alpha:1},9).wait(1));

	// Слой 4
	this.instance_1 = new lib.shadows6();
	this.instance_1.setTransform(-273.9,49.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({scaleX:1.35,scaleY:1.35,x:-114,y:157.2},9).wait(1));

	// Слой 6
	this.instance_2 = new lib.podvodka1_2();
	this.instance_2.setTransform(-228.5,-108.6,0.637,0.637);

	this.instance_3 = new lib.podvodka1_1();
	this.instance_3.setTransform(-258.1,-90.2,0.637,0.637);

	this.instance_4 = new lib.pencil8();
	this.instance_4.setTransform(-302.9,-111.5);

	this.instance_5 = new lib.shadows28();
	this.instance_5.setTransform(-273.9,161.5);

	this.instance_6 = new lib.blesk3();
	this.instance_6.setTransform(357.5,154.2,0.841,0.841);

	this.instance_7 = new lib.podvodka1_3();
	this.instance_7.setTransform(367.1,-3.6,0.637,0.637);

	this.instance_8 = new lib.podvodka1_1();
	this.instance_8.setTransform(337.4,14.8,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2}]}).wait(10));

	// Слой 2
	this.instance_9 = new lib.podlogka_img();
	this.instance_9.setTransform(-345.1,-225);

	this.instance_10 = new lib.podlogka_img();
	this.instance_10.setTransform(276.9,-225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_10},{t:this.instance_9}]}).wait(10));

	// Слой 3
	this.instance_11 = new lib.eye3();
	this.instance_11.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(10));

	// Слой 8
	this.instance_12 = new lib.make6_2();
	this.instance_12.setTransform(-2,152);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(10));

	// Слой 1
	this.instance_13 = new lib.face_img();
	this.instance_13.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation6_4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_99 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(99).call(this.frame_99).wait(1));

	// Слой 7
	this.instance = new lib.kist1();
	this.instance.setTransform(-9.6,166.9,1.275,1.275,-75);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:-110.2,x:-35.6,y:81.6},3).to({rotation:-75,x:-9.6,y:166.9},3).to({x:61.4,y:284.8},10).to({x:219.4,y:171.9},14).to({x:312.4,y:274.8},16).to({x:82.4,y:282.1},14).to({x:75.4,y:306.1},6).to({x:313.4,y:292.1},17).to({x:236.4,y:380.1,alpha:0.012},7).to({_off:true},1).wait(9));

	// Слой 4
	this.instance_1 = new lib.rouge11();
	this.instance_1.setTransform(-122.3,111,1.701,1.701);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(6).to({y:299.9,alpha:0.012},10).to({_off:true},1).wait(83));

	// Слой 6
	this.instance_2 = new lib.podvodka1_2();
	this.instance_2.setTransform(-228.5,-108.6,0.637,0.637);

	this.instance_3 = new lib.podvodka1_1();
	this.instance_3.setTransform(-258.1,-90.2,0.637,0.637);

	this.instance_4 = new lib.pencil8();
	this.instance_4.setTransform(-302.9,-111.5);

	this.instance_5 = new lib.shadows28();
	this.instance_5.setTransform(-273.9,161.5);

	this.instance_6 = new lib.shadows6();
	this.instance_6.setTransform(-273.9,49.3);

	this.instance_7 = new lib.blesk3();
	this.instance_7.setTransform(357.5,154.2,0.841,0.841);

	this.instance_8 = new lib.podvodka1_3();
	this.instance_8.setTransform(367.1,-3.6,0.637,0.637);

	this.instance_9 = new lib.podvodka1_1();
	this.instance_9.setTransform(337.4,14.8,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2}]}).wait(100));

	// Слой 2
	this.instance_10 = new lib.podlogka_img();
	this.instance_10.setTransform(-345.1,-225);

	this.instance_11 = new lib.podlogka_img();
	this.instance_11.setTransform(276.9,-225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_11},{t:this.instance_10}]}).wait(100));

	// Слой 3
	this.instance_12 = new lib.eye3();
	this.instance_12.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(100));

	// Слой 8
	this.instance_13 = new lib.make6_2();
	this.instance_13.setTransform(-2,152);
	this.instance_13.alpha = 0.012;
	this.instance_13._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(15).to({_off:false},0).to({alpha:1},75).wait(10));

	// Слой 1
	this.instance_14 = new lib.face_img();
	this.instance_14.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(100));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-561.5,-300,1123,616.1), new cjs.Rectangle(-561.5,-300,1123,635), new cjs.Rectangle(-561.5,-300,1123,653.9), new cjs.Rectangle(-561.5,-300,1123,672.8), new cjs.Rectangle(-561.5,-300,1123,691.8), new cjs.Rectangle(-561.5,-300,1123,646.9), new cjs.Rectangle(-561.5,-300,1123,638.8), new cjs.Rectangle(-561.5,-300,1123,630.8), new cjs.Rectangle(-561.5,-300,1123,622.7), new cjs.Rectangle(-561.5,-300,1123,614.6), new cjs.Rectangle(-561.5,-300,1123,606.6), rect=new cjs.Rectangle(-561.5,-300,1123,600), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-561.5,-300,1123,606.4), new cjs.Rectangle(-561.5,-300,1123,612.9), new cjs.Rectangle(-561.5,-300,1123,619.3), new cjs.Rectangle(-561.5,-300,1123,625.7), new cjs.Rectangle(-561.5,-300,1123,632.2), new cjs.Rectangle(-561.5,-300,1123,638.6), new cjs.Rectangle(-561.5,-300,1123,645.1), new cjs.Rectangle(-561.5,-300,1123,645.5), new cjs.Rectangle(-561.5,-300,1123,646), new cjs.Rectangle(-561.5,-300,1123,646.5), new cjs.Rectangle(-561.5,-300,1123,647), new cjs.Rectangle(-561.5,-300,1123,647.6), new cjs.Rectangle(-561.5,-300,1123,648.1), new cjs.Rectangle(-561.5,-300,1123,648.6), new cjs.Rectangle(-561.5,-300,1123,649.1), new cjs.Rectangle(-561.5,-300,1123,649.6), new cjs.Rectangle(-561.5,-300,1123,650.2), new cjs.Rectangle(-561.5,-300,1123,650.7), new cjs.Rectangle(-561.5,-300,1123,651.2), new cjs.Rectangle(-561.5,-300,1123,651.7), new cjs.Rectangle(-561.5,-300,1123,652.3), new cjs.Rectangle(-561.5,-300,1123,656.2), new cjs.Rectangle(-561.5,-300,1123,660.2), new cjs.Rectangle(-561.5,-300,1123,664.2), new cjs.Rectangle(-561.5,-300,1123,668.2), new cjs.Rectangle(-561.5,-300,1123,672.2), new cjs.Rectangle(-561.5,-300,1123,676.3), new cjs.Rectangle(-561.5,-300,1123,675.4), new cjs.Rectangle(-561.5,-300,1123,674.6), new cjs.Rectangle(-561.5,-300,1123,673.8), new cjs.Rectangle(-561.5,-300,1123,672.9), new cjs.Rectangle(-561.5,-300,1123,672.1), new cjs.Rectangle(-561.5,-300,1123,671.3), new cjs.Rectangle(-561.5,-300,1123,670.5), new cjs.Rectangle(-561.5,-300,1123,669.6), new cjs.Rectangle(-561.5,-300,1123,668.8), new cjs.Rectangle(-561.5,-300,1123,668), new cjs.Rectangle(-561.5,-300,1123,667.2), new cjs.Rectangle(-561.5,-300,1123,666.3), new cjs.Rectangle(-561.5,-300,1123,665.5), new cjs.Rectangle(-561.5,-300,1123,664.7), new cjs.Rectangle(-561.5,-300,1123,663.9), new cjs.Rectangle(-561.5,-300,1123,663), new cjs.Rectangle(-561.5,-300,1123,662.3), new cjs.Rectangle(-561.5,-300,1123,674.8), new cjs.Rectangle(-561.5,-300,1123,687.4), new cjs.Rectangle(-561.5,-300,1123,700), new cjs.Rectangle(-561.5,-300,1123,712.6), new cjs.Rectangle(-561.5,-300,1123,725.1), new cjs.Rectangle(-561.5,-300,1123,737.7), new cjs.Rectangle(-561.5,-300,1123,750.3), rect=new cjs.Rectangle(-561.5,-300,1123,600), rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation6_2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 7
	this.instance = new lib.kist1();
	this.instance.setTransform(211.4,234.4,1.275,1.275,-45);
	this.instance.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:-75,x:-9.6,y:166.9,alpha:1},9).wait(1));

	// Слой 4
	this.instance_1 = new lib.rouge11();
	this.instance_1.setTransform(361,-159);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({scaleX:1.7,scaleY:1.7,x:-122.3,y:111},9).wait(1));

	// Слой 6
	this.instance_2 = new lib.podvodka1_2();
	this.instance_2.setTransform(-228.5,-108.6,0.637,0.637);

	this.instance_3 = new lib.podvodka1_1();
	this.instance_3.setTransform(-258.1,-90.2,0.637,0.637);

	this.instance_4 = new lib.pencil8();
	this.instance_4.setTransform(-302.9,-111.5);

	this.instance_5 = new lib.shadows28();
	this.instance_5.setTransform(-273.9,161.5);

	this.instance_6 = new lib.shadows6();
	this.instance_6.setTransform(-273.9,49.3);

	this.instance_7 = new lib.blesk3();
	this.instance_7.setTransform(357.5,154.2,0.841,0.841);

	this.instance_8 = new lib.podvodka1_3();
	this.instance_8.setTransform(367.1,-3.6,0.637,0.637);

	this.instance_9 = new lib.podvodka1_1();
	this.instance_9.setTransform(337.4,14.8,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2}]}).wait(10));

	// Слой 2
	this.instance_10 = new lib.podlogka_img();
	this.instance_10.setTransform(-345.1,-225);

	this.instance_11 = new lib.podlogka_img();
	this.instance_11.setTransform(276.9,-225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_11},{t:this.instance_10}]}).wait(10));

	// Слой 3
	this.instance_12 = new lib.eye3();
	this.instance_12.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(10));

	// Слой 1
	this.instance_13 = new lib.face_img();
	this.instance_13.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,664.7);
p.frameBounds = [rect, new cjs.Rectangle(-561.5,-300,1123,651.6), new cjs.Rectangle(-561.5,-300,1123,638.6), new cjs.Rectangle(-561.5,-300,1123,625.3), new cjs.Rectangle(-561.5,-300,1123,611.1), rect=new cjs.Rectangle(-561.5,-300,1123,600), rect, rect, rect, rect];


(lib.animation5_18 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_49 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(49).call(this.frame_49).wait(1));

	// Слой 6
	this.instance = new lib.pencil6();
	this.instance.setTransform(-31.1,147.4,1.27,1.27,-45);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:-30.1,y:139.4},3).to({x:13.9,y:135.4},7).to({x:121.9,y:149.4},14).to({x:236.9,y:110.4},14).to({x:188.9,y:229.4,alpha:0.012},10).to({_off:true},1).wait(1));

	// Слой 2
	this.instance_1 = new lib.make5_7();
	this.instance_1.setTransform(45.4,-186.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(50));

	// Слой 3
	this.instance_2 = new lib.eye1();
	this.instance_2.setTransform(18,11);

	this.instance_3 = new lib.eye3();
	this.instance_3.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2}]}).to({state:[{t:this.instance_3}]},49).wait(1));

	// Слой 4
	this.instance_4 = new lib.make5_4();
	this.instance_4.setTransform(17.4,47.5);
	this.instance_4.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).to({alpha:1},38).wait(12));

	// Слой 7
	this.instance_5 = new lib.make5_6();
	this.instance_5.setTransform(48.4,-67);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(50));

	// Слой 8
	this.instance_6 = new lib.make5_5();
	this.instance_6.setTransform(59.4,-62.6);

	this.instance_7 = new lib.make5_3();
	this.instance_7.setTransform(47.4,42.4);

	this.instance_8 = new lib.make5_2();
	this.instance_8.setTransform(97.4,-60.1);

	this.instance_9 = new lib.make5_1();
	this.instance_9.setTransform(22.4,-66.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6}]}).wait(50));

	// Слой 1
	this.instance_10 = new lib.face_img();
	this.instance_10.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(50));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-561.5,-300,1123,606.5), new cjs.Rectangle(-561.5,-300,1123,618.4), new cjs.Rectangle(-561.5,-300,1123,630.4), new cjs.Rectangle(-561.5,-300,1123,600)];


(lib.animation5_16 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_72 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(72).call(this.frame_72).wait(1));

	// Слой 6
	this.instance = new lib.pencil6();
	this.instance.setTransform(-51,-77.5,1.27,1.27,-45);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:158,y:-143.5},23).to({x:248,y:-135.1},6).to({x:331,y:-61.2},5).to({x:248,y:-135.1},5).to({x:158,y:-143.5},7).to({x:-51,y:-77.5},14).to({x:-31.1,y:147.4},12).wait(1));

	// Слой 2
	this.instance_1 = new lib.make5_7();
	this.instance_1.setTransform(45.4,-186.6);
	this.instance_1.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({alpha:1},60).wait(13));

	// Слой 3
	this.instance_2 = new lib.eye1();
	this.instance_2.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(73));

	// Слой 7
	this.instance_3 = new lib.make5_6();
	this.instance_3.setTransform(48.4,-67);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(73));

	// Слой 8
	this.instance_4 = new lib.make5_5();
	this.instance_4.setTransform(59.4,-62.6);

	this.instance_5 = new lib.make5_3();
	this.instance_5.setTransform(47.4,42.4);

	this.instance_6 = new lib.make5_2();
	this.instance_6.setTransform(97.4,-60.1);

	this.instance_7 = new lib.make5_1();
	this.instance_7.setTransform(22.4,-66.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4}]}).wait(73));

	// Слой 1
	this.instance_8 = new lib.face_img();
	this.instance_8.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(73));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation5_14 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 6
	this.instance = new lib.pencil6();
	this.instance.setTransform(-243.9,-111.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:1.27,scaleY:1.27,rotation:-45,x:-51,y:-77.5},9).wait(1));

	// Слой 2
	this.instance_1 = new lib.podlogka0();
	this.instance_1.setTransform(-270.1,0);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({x:-405.1,alpha:0.012},8).to({_off:true},1).wait(1));

	// Слой 3
	this.instance_2 = new lib.eye1();
	this.instance_2.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(10));

	// Слой 7
	this.instance_3 = new lib.make5_6();
	this.instance_3.setTransform(48.4,-67);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(10));

	// Слой 8
	this.instance_4 = new lib.make5_5();
	this.instance_4.setTransform(59.4,-62.6);

	this.instance_5 = new lib.make5_3();
	this.instance_5.setTransform(47.4,42.4);

	this.instance_6 = new lib.make5_2();
	this.instance_6.setTransform(97.4,-60.1);

	this.instance_7 = new lib.make5_1();
	this.instance_7.setTransform(22.4,-66.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4}]}).wait(10));

	// Слой 1
	this.instance_8 = new lib.face_img();
	this.instance_8.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation5_12 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_69 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(69).call(this.frame_69).wait(1));

	// Слой 4
	this.instance = new lib.pencil3();
	this.instance.setTransform(-33,80.5,1.29,1.29,-45);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:102.6,y:9.5},11).to({x:261.1,y:45.3},13).to({x:310.1,y:-25.7},11).to({x:281.1,y:-37.7},5).to({x:266.1,y:-23.7},3).to({x:232.1,y:-39.7},4).to({x:218.1,y:-20.7},4).to({x:247.1,y:26.8},9).to({x:325.1,y:156.7,alpha:0.012},8).to({_off:true},1).wait(1));

	// Слой 6
	this.instance_1 = new lib.pencil6();
	this.instance_1.setTransform(-243.9,-111.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(70));

	// Слой 2
	this.instance_2 = new lib.podlogka_img();
	this.instance_2.setTransform(-345.1,-225);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(70));

	// Слой 3
	this.instance_3 = new lib.eye2();
	this.instance_3.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(70));

	// Слой 7
	this.instance_4 = new lib.make5_6();
	this.instance_4.setTransform(48.4,-67);
	this.instance_4.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).to({alpha:1},60).wait(10));

	// Слой 8
	this.instance_5 = new lib.make5_5();
	this.instance_5.setTransform(59.4,-62.6);

	this.instance_6 = new lib.make5_3();
	this.instance_6.setTransform(47.4,42.4);

	this.instance_7 = new lib.make5_2();
	this.instance_7.setTransform(97.4,-60.1);

	this.instance_8 = new lib.make5_1();
	this.instance_8.setTransform(22.4,-66.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5}]}).wait(70));

	// Слой 1
	this.instance_9 = new lib.face_img();
	this.instance_9.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(70));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation5_10 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 4
	this.instance = new lib.pencil3();
	this.instance.setTransform(-302.9,-111.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:1.29,scaleY:1.29,rotation:-45,x:-33,y:80.5},9).wait(1));

	// Слой 6
	this.instance_1 = new lib.pencil6();
	this.instance_1.setTransform(-243.9,-111.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(10));

	// Слой 2
	this.instance_2 = new lib.podlogka_img();
	this.instance_2.setTransform(-345.1,-225);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(10));

	// Слой 3
	this.instance_3 = new lib.eye2();
	this.instance_3.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(10));

	// Слой 8
	this.instance_4 = new lib.make5_5();
	this.instance_4.setTransform(59.4,-62.6);

	this.instance_5 = new lib.make5_3();
	this.instance_5.setTransform(47.4,42.4);

	this.instance_6 = new lib.make5_2();
	this.instance_6.setTransform(97.4,-60.1);

	this.instance_7 = new lib.make5_1();
	this.instance_7.setTransform(22.4,-66.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4}]}).wait(10));

	// Слой 1
	this.instance_8 = new lib.face_img();
	this.instance_8.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation5_8 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_88 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(88).call(this.frame_88).wait(1));

	// Слой 4
	this.instance = new lib.kist2();
	this.instance.setTransform(45.5,101.5,0.529,0.529,-143.8);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:24.5},2).to({x:36.5},2).to({x:22.5},2).to({rotation:-38.8,x:-46.5,y:60.5},6).to({x:74.5,y:-4.5},12).to({x:226.5,y:25.5},14).to({x:288.5,y:-50.5},8).to({x:247.5,y:-45.5},8).to({x:213.5,y:-63.5},7).to({x:189.5,y:-46.5},7).to({x:223.5,y:-3.5},7).to({x:247.5,y:180.4,alpha:0.012},12).to({_off:true},1).wait(1));

	// Слой 7
	this.instance_1 = new lib.shadows6();
	this.instance_1.setTransform(23,165.5,1.564,1.564);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(12).to({y:278.4,alpha:0.012},9).to({_off:true},1).wait(67));

	// Слой 6
	this.instance_2 = new lib.pencil6();
	this.instance_2.setTransform(-243.9,-111.5);

	this.instance_3 = new lib.pencil3();
	this.instance_3.setTransform(-302.9,-111.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_3},{t:this.instance_2}]}).wait(89));

	// Слой 2
	this.instance_4 = new lib.podlogka_img();
	this.instance_4.setTransform(-345.1,-225);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(89));

	// Слой 3
	this.instance_5 = new lib.eye2();
	this.instance_5.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(89));

	// Слой 9
	this.instance_6 = new lib.make5_5();
	this.instance_6.setTransform(59.4,-62.6);
	this.instance_6.alpha = 0.012;
	this.instance_6._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(12).to({_off:false},0).to({alpha:1},63).wait(14));

	// Слой 8
	this.instance_7 = new lib.make5_3();
	this.instance_7.setTransform(47.4,42.4);

	this.instance_8 = new lib.make5_2();
	this.instance_8.setTransform(97.4,-60.1);

	this.instance_9 = new lib.make5_1();
	this.instance_9.setTransform(22.4,-66.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_9},{t:this.instance_8},{t:this.instance_7}]}).wait(89));

	// Слой 1
	this.instance_10 = new lib.face_img();
	this.instance_10.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(89));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-561.5,-300,1123,606.9), new cjs.Rectangle(-561.5,-300,1123,619.4), new cjs.Rectangle(-561.5,-300,1123,632), new cjs.Rectangle(-561.5,-300,1123,644.5), new cjs.Rectangle(-561.5,-300,1123,657.1), rect=new cjs.Rectangle(-561.5,-300,1123,600), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation5_7 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 4
	this.instance = new lib.kist2();
	this.instance.setTransform(167.5,123.5,0.529,0.529,-143.8);
	this.instance.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:45.5,y:101.5,alpha:1},9).wait(1));

	// Слой 7
	this.instance_1 = new lib.shadows6();
	this.instance_1.setTransform(-269.9,50.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({scaleX:1.56,scaleY:1.56,x:23,y:165.5},9).wait(1));

	// Слой 6
	this.instance_2 = new lib.pencil6();
	this.instance_2.setTransform(-243.9,-111.5);

	this.instance_3 = new lib.pencil3();
	this.instance_3.setTransform(-302.9,-111.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_3},{t:this.instance_2}]}).wait(10));

	// Слой 2
	this.instance_4 = new lib.podlogka_img();
	this.instance_4.setTransform(-345.1,-225);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(10));

	// Слой 3
	this.instance_5 = new lib.eye2();
	this.instance_5.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(10));

	// Слой 8
	this.instance_6 = new lib.make5_3();
	this.instance_6.setTransform(47.4,42.4);

	this.instance_7 = new lib.make5_2();
	this.instance_7.setTransform(97.4,-60.1);

	this.instance_8 = new lib.make5_1();
	this.instance_8.setTransform(22.4,-66.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_8},{t:this.instance_7},{t:this.instance_6}]}).wait(10));

	// Слой 1
	this.instance_9 = new lib.face_img();
	this.instance_9.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation5_5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_119 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(119).call(this.frame_119).wait(1));

	// Слой 7
	this.instance = new lib.kist2();
	this.instance.setTransform(28.5,121.5,0.529,0.529,-143.8);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:42.5},3).to({x:26.5},3).to({x:39.5},3).to({rotation:-49.5,x:143.5,y:69.5},6).to({x:239.5,y:40.5},10).to({x:147.5,y:11.1},11).to({x:264.5,y:8.1},13).to({x:184.5,y:-55.9},14).to({x:272.5,y:-70.9},12).to({x:197.5,y:-107.7},14).to({x:-26.5,y:121.2},5).to({x:120.5,y:128.3},9).to({x:264.5,y:76.3},9).to({rotation:-19.5,x:167.5,y:262.2,alpha:0.012},6).to({_off:true},1).wait(1));

	// Слой 4
	this.instance_1 = new lib.shadows15();
	this.instance_1.setTransform(26,193,1.512,1.512);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(9).to({y:277,alpha:0.012},10).to({_off:true},1).wait(100));

	// Слой 6
	this.instance_2 = new lib.pencil6();
	this.instance_2.setTransform(-243.9,-111.5);

	this.instance_3 = new lib.pencil3();
	this.instance_3.setTransform(-302.9,-111.5);

	this.instance_4 = new lib.shadows6();
	this.instance_4.setTransform(-269.9,50.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_4},{t:this.instance_3},{t:this.instance_2}]}).wait(120));

	// Слой 2
	this.instance_5 = new lib.podlogka_img();
	this.instance_5.setTransform(-345.1,-225);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(120));

	// Слой 3
	this.instance_6 = new lib.eye2();
	this.instance_6.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(120));

	// Слой 10
	this.instance_7 = new lib.make5_3();
	this.instance_7.setTransform(47.4,42.4);
	this.instance_7.alpha = 0.012;
	this.instance_7._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(94).to({_off:false},0).to({alpha:1},18).wait(8));

	// Слой 9
	this.instance_8 = new lib.make5_2();
	this.instance_8.setTransform(97.4,-60.1);
	this.instance_8.alpha = 0.012;
	this.instance_8._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(16).to({_off:false},0).to({alpha:1},73).wait(31));

	// Слой 8
	this.instance_9 = new lib.make5_1();
	this.instance_9.setTransform(22.4,-66.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(120));

	// Слой 1
	this.instance_10 = new lib.face_img();
	this.instance_10.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(120));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-561.5,-300,1123,602.7), new cjs.Rectangle(-561.5,-300,1123,611.1), new cjs.Rectangle(-561.5,-300,1123,619.5), new cjs.Rectangle(-561.5,-300,1123,627.9), new cjs.Rectangle(-561.5,-300,1123,636.3), new cjs.Rectangle(-561.5,-300,1123,644.7), new cjs.Rectangle(-561.5,-300,1123,653.1), rect=new cjs.Rectangle(-561.5,-300,1123,600), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-561.5,-300,1123,619.7), new cjs.Rectangle(-561.5,-300,1123,652.5), new cjs.Rectangle(-561.5,-300,1123,684.4), new cjs.Rectangle(-561.5,-300,1123,600)];


(lib.animation5_3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_119 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(119).call(this.frame_119).wait(1));

	// Слой 7
	this.instance = new lib.kist2();
	this.instance.setTransform(117.5,121.5,0.529,0.529,-143.8);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:112.5},3).to({x:117.5},3).to({rotation:-44.5,x:-21.5,y:54.5},5).to({x:21.5,y:-0.5},12).to({x:77.5,y:80.5},12).to({x:108.4,y:-76.2},12).to({x:130.5,y:68.8},16).to({x:29.5,y:-41.2},17).to({x:-32.5,y:77.8},18).to({x:83.5,y:21.8},12).to({rotation:-143.8,x:28.5,y:121.5},9).wait(1));

	// Слой 4
	this.instance_1 = new lib.shadows15();
	this.instance_1.setTransform(26,193,1.512,1.512);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(120));

	// Слой 6
	this.instance_2 = new lib.pencil6();
	this.instance_2.setTransform(-243.9,-111.5);

	this.instance_3 = new lib.pencil3();
	this.instance_3.setTransform(-302.9,-111.5);

	this.instance_4 = new lib.shadows6();
	this.instance_4.setTransform(-269.9,50.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_4},{t:this.instance_3},{t:this.instance_2}]}).wait(120));

	// Слой 2
	this.instance_5 = new lib.podlogka_img();
	this.instance_5.setTransform(-345.1,-225);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(120));

	// Слой 3
	this.instance_6 = new lib.eye2();
	this.instance_6.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(120));

	// Слой 8
	this.instance_7 = new lib.make5_1();
	this.instance_7.setTransform(22.4,-66.6);
	this.instance_7.alpha = 0.012;
	this.instance_7._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(11).to({_off:false},0).to({alpha:1},99).wait(10));

	// Слой 1
	this.instance_8 = new lib.face_img();
	this.instance_8.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(120));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation5_2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 7
	this.instance = new lib.kist2();
	this.instance.setTransform(167.5,123.5,0.529,0.529,-143.8);
	this.instance.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:117.5,y:121.5,alpha:1},9).wait(1));

	// Слой 4
	this.instance_1 = new lib.shadows15();
	this.instance_1.setTransform(-269.9,159.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({scaleX:1.51,scaleY:1.51,x:26,y:193},9).wait(1));

	// Слой 6
	this.instance_2 = new lib.pencil6();
	this.instance_2.setTransform(-243.9,-111.5);

	this.instance_3 = new lib.pencil3();
	this.instance_3.setTransform(-302.9,-111.5);

	this.instance_4 = new lib.shadows6();
	this.instance_4.setTransform(-269.9,50.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_4},{t:this.instance_3},{t:this.instance_2}]}).wait(10));

	// Слой 2
	this.instance_5 = new lib.podlogka_img();
	this.instance_5.setTransform(-345.1,-225);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(10));

	// Слой 3
	this.instance_6 = new lib.eye3();
	this.instance_6.setTransform(18,11);

	this.instance_7 = new lib.eye2();
	this.instance_7.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_6}]}).to({state:[{t:this.instance_7}]},9).wait(1));

	// Слой 1
	this.instance_8 = new lib.face_img();
	this.instance_8.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation4_19 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_49 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(49).call(this.frame_49).wait(1));

	// Слой 4
	this.instance = new lib.pencil8();
	this.instance.setTransform(139.5,-100.5,1.367,1.367,-30);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:198.5,y:-115.5},8).to({x:305.8,y:-36.5},10).to({x:218.8,y:-109.5},11).to({x:148.8,y:-103.8},13).to({x:260.8,y:127.3,alpha:0.012},6).to({_off:true},1).wait(1));

	// Слой 5
	this.instance_1 = new lib.make4_7();
	this.instance_1.setTransform(45.5,-187.5);
	this.instance_1.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({alpha:1},42).wait(8));

	// Слой 7
	this.instance_2 = new lib.make4_6();
	this.instance_2.setTransform(45.5,-187.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(50));

	// Слой 2
	this.instance_3 = new lib.podlogka();
	this.instance_3.setTransform(40.9,0);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(24).to({alpha:0.012},16).to({_off:true},1).wait(9));

	// Слой 3
	this.instance_4 = new lib.eye1();
	this.instance_4.setTransform(18,11);

	this.instance_5 = new lib.eye3();
	this.instance_5.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_4}]}).to({state:[{t:this.instance_5}]},49).wait(1));

	// Слой 8
	this.instance_6 = new lib.make4_5();
	this.instance_6.setTransform(54,-11);

	this.instance_7 = new lib.make4_4();
	this.instance_7.setTransform(60,138.4);

	this.instance_8 = new lib.make4_3();
	this.instance_8.setTransform(73.2,227.4);

	this.instance_9 = new lib.make4_2();
	this.instance_9.setTransform(47.5,189.4);

	this.instance_10 = new lib.make4_1();
	this.instance_10.setTransform(56,129.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6}]}).wait(50));

	// Слой 1
	this.instance_11 = new lib.face_img();
	this.instance_11.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(50));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,601.4);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation4_17 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 6
	this.instance = new lib.pencil8();
	this.instance.setTransform(-245.4,-89.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:1.37,scaleY:1.37,rotation:-30,x:139.5,y:-100.5},9).wait(1));

	// Слой 7
	this.instance_1 = new lib.make4_6();
	this.instance_1.setTransform(45.5,-187.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(10));

	// Слой 2
	this.instance_2 = new lib.podlogka_img();
	this.instance_2.setTransform(-345.1,-225);

	this.instance_3 = new lib.podlogka_img();
	this.instance_3.setTransform(276.9,-225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_3},{t:this.instance_2}]}).wait(10));

	// Слой 3
	this.instance_4 = new lib.eye1();
	this.instance_4.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(10));

	// Слой 8
	this.instance_5 = new lib.make4_5();
	this.instance_5.setTransform(54,-11);

	this.instance_6 = new lib.make4_4();
	this.instance_6.setTransform(60,138.4);

	this.instance_7 = new lib.make4_3();
	this.instance_7.setTransform(73.2,227.4);

	this.instance_8 = new lib.make4_2();
	this.instance_8.setTransform(47.5,189.4);

	this.instance_9 = new lib.make4_1();
	this.instance_9.setTransform(56,129.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5}]}).wait(10));

	// Слой 1
	this.instance_10 = new lib.face_img();
	this.instance_10.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,601.4);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation4_15 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_64 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(64).call(this.frame_64).wait(1));

	// Слой 4
	this.instance = new lib.pencil9();
	this.instance.setTransform(-55,24.4,1.459,1.459,-15);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:-92,y:-26.6},4).to({x:126,y:-82.6},19).to({x:277,y:-23.6},8).to({x:170,y:-93.6},8).to({x:-91,y:-40.6},18).to({x:192,y:44.4,alpha:0.012},6).to({_off:true},1).wait(1));

	// Слой 7
	this.instance_1 = new lib.make4_6();
	this.instance_1.setTransform(45.5,-187.5);
	this.instance_1.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({alpha:1},57).wait(8));

	// Слой 6
	this.instance_2 = new lib.pencil8();
	this.instance_2.setTransform(-245.4,-89.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(65));

	// Слой 2
	this.instance_3 = new lib.podlogka_img();
	this.instance_3.setTransform(-345.1,-225);

	this.instance_4 = new lib.podlogka_img();
	this.instance_4.setTransform(276.9,-225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_4},{t:this.instance_3}]}).wait(65));

	// Слой 3
	this.instance_5 = new lib.eye1();
	this.instance_5.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(65));

	// Слой 8
	this.instance_6 = new lib.make4_5();
	this.instance_6.setTransform(54,-11);

	this.instance_7 = new lib.make4_4();
	this.instance_7.setTransform(60,138.4);

	this.instance_8 = new lib.make4_3();
	this.instance_8.setTransform(73.2,227.4);

	this.instance_9 = new lib.make4_2();
	this.instance_9.setTransform(47.5,189.4);

	this.instance_10 = new lib.make4_1();
	this.instance_10.setTransform(56,129.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6}]}).wait(65));

	// Слой 1
	this.instance_11 = new lib.face_img();
	this.instance_11.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(65));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,601.4);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation4_13 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 4
	this.instance = new lib.pencil9();
	this.instance.setTransform(-302.9,-89.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:1.46,scaleY:1.46,rotation:-15,x:-55,y:24.4},9).wait(1));

	// Слой 6
	this.instance_1 = new lib.pencil8();
	this.instance_1.setTransform(-245.4,-89.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(10));

	// Слой 2
	this.instance_2 = new lib.podlogka_img();
	this.instance_2.setTransform(-345.1,-225);

	this.instance_3 = new lib.podlogka_img();
	this.instance_3.setTransform(276.9,-225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_3},{t:this.instance_2}]}).wait(10));

	// Слой 3
	this.instance_4 = new lib.eye1();
	this.instance_4.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(10));

	// Слой 8
	this.instance_5 = new lib.make4_5();
	this.instance_5.setTransform(54,-11);

	this.instance_6 = new lib.make4_4();
	this.instance_6.setTransform(60,138.4);

	this.instance_7 = new lib.make4_3();
	this.instance_7.setTransform(73.2,227.4);

	this.instance_8 = new lib.make4_2();
	this.instance_8.setTransform(47.5,189.4);

	this.instance_9 = new lib.make4_1();
	this.instance_9.setTransform(56,129.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5}]}).wait(10));

	// Слой 1
	this.instance_10 = new lib.face_img();
	this.instance_10.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,601.4);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation4_11 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_44 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(44).call(this.frame_44).wait(1));

	// Слой 4
	this.instance = new lib.podvodka1_4();
	this.instance.setTransform(-58.9,-76.6,1.004,1.004,30);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:60,x:80.1,y:-105.3},8).to({rotation:90,x:200.1,y:-40.2},10).to({rotation:105,x:280.1,y:13.8},8).to({rotation:75,x:332.2,y:-47.2},8).to({rotation:135,x:380.9,y:111.8,alpha:0.012},9).to({_off:true},1).wait(1));

	// Слой 6
	this.instance_1 = new lib.pencil9();
	this.instance_1.setTransform(-302.9,-89.5);

	this.instance_2 = new lib.pencil8();
	this.instance_2.setTransform(-245.4,-89.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2},{t:this.instance_1}]}).wait(45));

	// Слой 2
	this.instance_3 = new lib.podlogka_img();
	this.instance_3.setTransform(-345.1,-225);

	this.instance_4 = new lib.podlogka_img();
	this.instance_4.setTransform(276.9,-225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_4},{t:this.instance_3}]}).wait(45));

	// Слой 3
	this.instance_5 = new lib.eye1();
	this.instance_5.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(45));

	// Слой 7
	this.instance_6 = new lib.make4_5();
	this.instance_6.setTransform(54,-11);
	this.instance_6.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_6).to({alpha:1},34).wait(11));

	// Слой 8
	this.instance_7 = new lib.make4_4();
	this.instance_7.setTransform(60,138.4);

	this.instance_8 = new lib.make4_3();
	this.instance_8.setTransform(73.2,227.4);

	this.instance_9 = new lib.make4_2();
	this.instance_9.setTransform(47.5,189.4);

	this.instance_10 = new lib.make4_1();
	this.instance_10.setTransform(56,129.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7}]}).wait(45));

	// Слой 1
	this.instance_11 = new lib.face_img();
	this.instance_11.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(45));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,601.4);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation4_9 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 4
	this.instance = new lib.podvodka1_4();
	this.instance.setTransform(369.1,-88.6,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:1,scaleY:1,rotation:30,x:-58.9,y:-76.6},9).wait(1));

	// Слой 7
	this.instance_1 = new lib.podvodka1_1();
	this.instance_1.setTransform(339.4,-70.1,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({_off:true},1).wait(9));

	// Слой 6
	this.instance_2 = new lib.pencil9();
	this.instance_2.setTransform(-302.9,-89.5);

	this.instance_3 = new lib.pencil8();
	this.instance_3.setTransform(-245.4,-89.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_3},{t:this.instance_2}]}).wait(10));

	// Слой 2
	this.instance_4 = new lib.podlogka_img();
	this.instance_4.setTransform(-345.1,-225);

	this.instance_5 = new lib.podlogka_img();
	this.instance_5.setTransform(276.9,-225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_5},{t:this.instance_4}]}).wait(10));

	// Слой 3
	this.instance_6 = new lib.eye1();
	this.instance_6.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(10));

	// Слой 8
	this.instance_7 = new lib.make4_4();
	this.instance_7.setTransform(60,138.4);

	this.instance_8 = new lib.make4_3();
	this.instance_8.setTransform(73.2,227.4);

	this.instance_9 = new lib.make4_2();
	this.instance_9.setTransform(47.5,189.4);

	this.instance_10 = new lib.make4_1();
	this.instance_10.setTransform(56,129.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7}]}).wait(10));

	// Слой 1
	this.instance_11 = new lib.face_img();
	this.instance_11.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,601.4);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation4_7 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_119 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(119).call(this.frame_119).wait(1));

	// Слой 4
	this.instance = new lib.gubka();
	this.instance.setTransform(-2.5,252.5,0.479,0.479,15);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:0.4,scaleY:0.4,x:12.7,y:236.5},3).to({scaleX:0.48,scaleY:0.48,x:-2.5,y:252.5},3).to({scaleX:0.4,scaleY:0.4,x:12.7,y:236.5},3).to({scaleX:0.48,scaleY:0.48,x:-112.5,y:96.5},5).wait(10).to({scaleX:0.39,scaleY:0.39,x:-53.5,y:126.5},7).to({scaleX:0.48,scaleY:0.48,x:19.5,y:175.5},6).to({scaleX:0.39,scaleY:0.39,x:58.5,y:205.5},6).to({scaleX:0.48,scaleY:0.48,x:130.5,y:157.5},8).to({scaleX:0.38,scaleY:0.38},8).to({scaleX:0.48,scaleY:0.48,x:89.5,y:232.5},7).to({scaleX:0.37,scaleY:0.37},5).to({scaleX:0.48,scaleY:0.48,x:15.5,y:238.6},6).to({scaleX:0.42,scaleY:0.42},4).to({scaleX:0.48,scaleY:0.48,x:141.5,y:207.5},6).to({scaleX:0.37,scaleY:0.37},4).to({scaleX:0.48,scaleY:0.48,x:-16.5,y:194.5},7).to({scaleX:0.35,scaleY:0.35},4).to({scaleX:0.48,scaleY:0.48,x:151.5,y:80.5},7).to({scaleX:0.4,scaleY:0.4},3).to({scaleX:0.48,scaleY:0.48,x:234.5,y:297.5,alpha:0.012},6).to({_off:true},1).wait(1));

	// Слой 7
	this.instance_1 = new lib.blesk5();
	this.instance_1.setTransform(35.5,209.4,1.195,1.195);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(14).to({y:361.3,alpha:0.012},10).to({_off:true},1).wait(95));

	// Слой 6
	this.instance_2 = new lib.pencil9();
	this.instance_2.setTransform(-302.9,-89.5);

	this.instance_3 = new lib.pencil8();
	this.instance_3.setTransform(-245.4,-89.5);

	this.instance_4 = new lib.podvodka1_4();
	this.instance_4.setTransform(369.1,-88.6,0.637,0.637);

	this.instance_5 = new lib.podvodka1_1();
	this.instance_5.setTransform(339.4,-70.1,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2}]}).wait(120));

	// Слой 2
	this.instance_6 = new lib.podlogka_img();
	this.instance_6.setTransform(-345.1,-225);

	this.instance_7 = new lib.podlogka_img();
	this.instance_7.setTransform(276.9,-225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6}]}).wait(120));

	// Слой 3
	this.instance_8 = new lib.eye1();
	this.instance_8.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(120));

	// Слой 11
	this.instance_9 = new lib.make4_4();
	this.instance_9.setTransform(60,138.4);
	this.instance_9.alpha = 0.012;
	this.instance_9._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(98).to({_off:false},0).to({alpha:1},14).wait(8));

	// Слой 10
	this.instance_10 = new lib.make4_3();
	this.instance_10.setTransform(73.2,227.4);
	this.instance_10.alpha = 0.012;
	this.instance_10._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(77).to({_off:false},0).to({alpha:1},12).wait(31));

	// Слой 9
	this.instance_11 = new lib.make4_2();
	this.instance_11.setTransform(47.5,189.4);
	this.instance_11.alpha = 0.012;
	this.instance_11._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(14).to({_off:false},0).to({alpha:1},57).wait(49));

	// Слой 8
	this.instance_12 = new lib.make4_1();
	this.instance_12.setTransform(56,129.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(120));

	// Слой 1
	this.instance_13 = new lib.face_img();
	this.instance_13.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(120));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,613.9);
p.frameBounds = [rect, new cjs.Rectangle(-561.5,-300,1123,605.2), rect=new cjs.Rectangle(-561.5,-300,1123,600), rect, rect, new cjs.Rectangle(-561.5,-300,1123,605.2), new cjs.Rectangle(-561.5,-300,1123,613.9), new cjs.Rectangle(-561.5,-300,1123,605.2), rect=new cjs.Rectangle(-561.5,-300,1123,600), rect, rect, rect, rect, rect, new cjs.Rectangle(-561.5,-300,1123,601.4), new cjs.Rectangle(-561.5,-300,1123,606.3), new cjs.Rectangle(-561.5,-300,1123,621.5), new cjs.Rectangle(-561.5,-300,1123,636.7), new cjs.Rectangle(-561.5,-300,1123,651.9), new cjs.Rectangle(-561.5,-300,1123,667.1), new cjs.Rectangle(-561.5,-300,1123,682.3), new cjs.Rectangle(-561.5,-300,1123,697.5), new cjs.Rectangle(-561.5,-300,1123,712.7), new cjs.Rectangle(-561.5,-300,1123,727.9), new cjs.Rectangle(-561.5,-300,1123,743.1), rect=new cjs.Rectangle(-561.5,-300,1123,601.4), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-561.5,-300,1123,621.1), new cjs.Rectangle(-561.5,-300,1123,659), new cjs.Rectangle(-561.5,-300,1123,601.4)];


(lib.animation4_5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 4
	this.instance = new lib.gubka();
	this.instance.setTransform(-172.5,160.3,0.479,0.479,15);
	this.instance.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:-2.5,y:252.5,alpha:1},9).wait(1));

	// Слой 7
	this.instance_1 = new lib.blesk5();
	this.instance_1.setTransform(355.5,88.4,0.841,0.841);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({scaleX:1.2,scaleY:1.2,x:35.5,y:209.4},9).wait(1));

	// Слой 6
	this.instance_2 = new lib.pencil9();
	this.instance_2.setTransform(-302.9,-89.5);

	this.instance_3 = new lib.pencil8();
	this.instance_3.setTransform(-245.4,-89.5);

	this.instance_4 = new lib.podvodka1_4();
	this.instance_4.setTransform(369.1,-88.6,0.637,0.637);

	this.instance_5 = new lib.podvodka1_1();
	this.instance_5.setTransform(339.4,-70.1,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2}]}).wait(10));

	// Слой 2
	this.instance_6 = new lib.podlogka_img();
	this.instance_6.setTransform(-345.1,-225);

	this.instance_7 = new lib.podlogka_img();
	this.instance_7.setTransform(276.9,-225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6}]}).wait(10));

	// Слой 3
	this.instance_8 = new lib.eye1();
	this.instance_8.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(10));

	// Слой 8
	this.instance_9 = new lib.make4_1();
	this.instance_9.setTransform(56,129.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(10));

	// Слой 1
	this.instance_10 = new lib.face_img();
	this.instance_10.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-561.5,-300,1123,603.5), new cjs.Rectangle(-561.5,-300,1123,613.9)];


(lib.animation4_3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_104 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(104).call(this.frame_104).wait(1));

	// Слой 7
	this.instance = new lib.kist2();
	this.instance.setTransform(117.5,121.5,0.529,0.529,-143.8);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:105.5},3).to({x:117.5},3).to({x:105.5},3).to({x:44.5},4).to({x:29.5},3).to({x:40.5},2).to({rotation:-34.3,x:-12.5,y:132.5},8).to({x:93.5,y:141.5},10).to({x:243.5,y:104.5},9).to({x:106.5,y:161.5},10).to({x:-0.5,y:148},11).to({x:102.5,y:220},7).to({x:249.5,y:117.2},8).to({x:132.5,y:242.2},6).to({x:-33.5,y:151.2},8).to({x:178.5,y:295.1,alpha:0.012},8).to({_off:true},1).wait(1));

	// Слой 4
	this.instance_1 = new lib.shadows12();
	this.instance_1.setTransform(26.3,182.5,1.427,1.427);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(18).to({y:303.5,alpha:0.012},8).to({_off:true},1).wait(78));

	// Слой 6
	this.instance_2 = new lib.pencil9();
	this.instance_2.setTransform(-302.9,-89.5);

	this.instance_3 = new lib.pencil8();
	this.instance_3.setTransform(-245.4,-89.5);

	this.instance_4 = new lib.blesk5();
	this.instance_4.setTransform(355.5,88.4,0.841,0.841);

	this.instance_5 = new lib.podvodka1_4();
	this.instance_5.setTransform(369.1,-88.6,0.637,0.637);

	this.instance_6 = new lib.podvodka1_1();
	this.instance_6.setTransform(339.4,-70.1,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2}]}).wait(105));

	// Слой 2
	this.instance_7 = new lib.podlogka_img();
	this.instance_7.setTransform(-345.1,-225);

	this.instance_8 = new lib.podlogka_img();
	this.instance_8.setTransform(276.9,-225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_8},{t:this.instance_7}]}).wait(105));

	// Слой 3
	this.instance_9 = new lib.eye1();
	this.instance_9.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(105));

	// Слой 8
	this.instance_10 = new lib.make4_1();
	this.instance_10.setTransform(56,129.4);
	this.instance_10.alpha = 0.012;
	this.instance_10._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(26).to({_off:false},0).to({alpha:1},69).wait(10));

	// Слой 1
	this.instance_11 = new lib.face_img();
	this.instance_11.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(105));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-561.5,-300,1123,614.8), new cjs.Rectangle(-561.5,-300,1123,629.9), new cjs.Rectangle(-561.5,-300,1123,645), new cjs.Rectangle(-561.5,-300,1123,660.2), new cjs.Rectangle(-561.5,-300,1123,675.3), rect=new cjs.Rectangle(-561.5,-300,1123,600), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-561.5,-300,1123,606), new cjs.Rectangle(-561.5,-300,1123,616.3), new cjs.Rectangle(-561.5,-300,1123,626.6), new cjs.Rectangle(-561.5,-300,1123,637.1), new cjs.Rectangle(-561.5,-300,1123,624), new cjs.Rectangle(-561.5,-300,1123,611.2), rect=new cjs.Rectangle(-561.5,-300,1123,600), rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-561.5,-300,1123,617.5), new cjs.Rectangle(-561.5,-300,1123,638.3), new cjs.Rectangle(-561.5,-300,1123,659.3), new cjs.Rectangle(-561.5,-300,1123,647.7), new cjs.Rectangle(-561.5,-300,1123,636.3), new cjs.Rectangle(-561.5,-300,1123,625), new cjs.Rectangle(-561.5,-300,1123,613.6), new cjs.Rectangle(-561.5,-300,1123,602.2), rect=new cjs.Rectangle(-561.5,-300,1123,600), rect, rect, rect, new cjs.Rectangle(-561.5,-300,1123,604.1), new cjs.Rectangle(-561.5,-300,1123,622.1), new cjs.Rectangle(-561.5,-300,1123,640.1), new cjs.Rectangle(-561.5,-300,1123,658.1), new cjs.Rectangle(-561.5,-300,1123,676.1), new cjs.Rectangle(-561.5,-300,1123,694.1), new cjs.Rectangle(-561.5,-300,1123,712.3), new cjs.Rectangle(-561.5,-300,1123,600)];


(lib.animation4_2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 7
	this.instance = new lib.kist2();
	this.instance.setTransform(167.5,123.5,0.529,0.529,-143.8);
	this.instance.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:117.5,y:121.5,alpha:1},9).wait(1));

	// Слой 4
	this.instance_1 = new lib.shadows12();
	this.instance_1.setTransform(-273.9,127.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({scaleX:1.43,scaleY:1.43,x:26.3,y:182.5},9).wait(1));

	// Слой 6
	this.instance_2 = new lib.pencil9();
	this.instance_2.setTransform(-302.9,-89.5);

	this.instance_3 = new lib.pencil8();
	this.instance_3.setTransform(-245.4,-89.5);

	this.instance_4 = new lib.blesk5();
	this.instance_4.setTransform(355.5,88.4,0.841,0.841);

	this.instance_5 = new lib.podvodka1_4();
	this.instance_5.setTransform(369.1,-88.6,0.637,0.637);

	this.instance_6 = new lib.podvodka1_1();
	this.instance_6.setTransform(339.4,-70.1,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2}]}).wait(10));

	// Слой 2
	this.instance_7 = new lib.podlogka_img();
	this.instance_7.setTransform(-345.1,-225);

	this.instance_8 = new lib.podlogka_img();
	this.instance_8.setTransform(276.9,-225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_8},{t:this.instance_7}]}).wait(10));

	// Слой 3
	this.instance_9 = new lib.eye3();
	this.instance_9.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(10));

	// Слой 1
	this.instance_10 = new lib.face_img();
	this.instance_10.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation3_29 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_89 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(89).call(this.frame_89).wait(1));

	// Слой 4
	this.instance = new lib.gubka();
	this.instance.setTransform(-2.5,252.5,0.479,0.479,15);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:0.4,scaleY:0.4,x:12.7,y:236.5},3).to({scaleX:0.48,scaleY:0.48,x:-2.5,y:252.5},3).to({scaleX:0.4,scaleY:0.4,x:12.7,y:236.5},3).to({scaleX:0.48,scaleY:0.48,x:-138.5,y:-12.5},5).to({x:-38.5,y:-80.5},10).to({x:98.4,y:-98.5},11).to({x:226.4,y:-52.1},11).to({x:141.4,y:68.8},10).to({x:-6.6,y:108.8},10).to({x:-118.6,y:80.8},14).to({x:-212.5,y:217.7,alpha:0.012},8).to({_off:true},1).wait(1));

	// Слой 8
	this.instance_1 = new lib.blesk3();
	this.instance_1.setTransform(31.5,203.4,1.075,1.075);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(14).to({y:342.4,alpha:0.012},9).to({_off:true},1).wait(66));

	// Слой 2
	this.instance_2 = new lib.podlogka();
	this.instance_2.setTransform(40.9,0);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(47).to({alpha:0.012},16).to({_off:true},1).wait(26));

	// Слой 3
	this.instance_3 = new lib.eye1();
	this.instance_3.setTransform(18,11);

	this.instance_4 = new lib.eye3();
	this.instance_4.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_3}]}).to({state:[{t:this.instance_4}]},89).wait(1));

	// Слой 6
	this.instance_5 = new lib.make3_8();
	this.instance_5.setTransform(22.4,-32.9);
	this.instance_5.alpha = 0.012;
	this.instance_5._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(14).to({_off:false},0).to({alpha:1},66).wait(10));

	// Слой 7
	this.instance_6 = new lib.make1_7();
	this.instance_6.setTransform(55,-12);

	this.instance_7 = new lib.make3_9();
	this.instance_7.setTransform(24.4,43.4);

	this.instance_8 = new lib.make3_7();
	this.instance_8.setTransform(106,35.6);

	this.instance_9 = new lib.make3_6();
	this.instance_9.setTransform(-22.6,45.4);

	this.instance_10 = new lib.make3_5();
	this.instance_10.setTransform(22.4,-39);

	this.instance_11 = new lib.make3_2();
	this.instance_11.setTransform(59.4,188.4);

	this.instance_12 = new lib.make3_4();
	this.instance_12.setTransform(97.4,-17);

	this.instance_13 = new lib.make3_3();
	this.instance_13.setTransform(-13.6,-14.1);

	this.instance_14 = new lib.make3_1();
	this.instance_14.setTransform(-37.6,149.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6}]}).wait(90));

	// Слой 1
	this.instance_15 = new lib.face_img();
	this.instance_15.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(90));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,613.9);
p.frameBounds = [rect, new cjs.Rectangle(-561.5,-300,1123,605.2), rect=new cjs.Rectangle(-561.5,-300,1123,600.4), rect, rect, new cjs.Rectangle(-561.5,-300,1123,605.2), new cjs.Rectangle(-561.5,-300,1123,613.9), new cjs.Rectangle(-561.5,-300,1123,605.2), rect=new cjs.Rectangle(-561.5,-300,1123,600.4), rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-561.5,-300,1123,607.9), new cjs.Rectangle(-561.5,-300,1123,623.3), new cjs.Rectangle(-561.5,-300,1123,638.7), new cjs.Rectangle(-561.5,-300,1123,654.2), new cjs.Rectangle(-561.5,-300,1123,669.6), new cjs.Rectangle(-561.5,-300,1123,685), new cjs.Rectangle(-561.5,-300,1123,700.5), new cjs.Rectangle(-561.5,-300,1123,716), rect=new cjs.Rectangle(-561.5,-300,1123,600.4), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation3_27 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 4
	this.instance = new lib.gubka();
	this.instance.setTransform(-172.5,160.3,0.479,0.479,15);
	this.instance.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:-2.5,y:252.5,alpha:1},9).wait(1));

	// Слой 8
	this.instance_1 = new lib.blesk3();
	this.instance_1.setTransform(355.5,156.4,0.841,0.841);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({scaleX:1.08,scaleY:1.08,x:31.5,y:203.4},9).wait(1));

	// Слой 2
	this.instance_2 = new lib.podlogka_img();
	this.instance_2.setTransform(-345.1,-225);

	this.instance_3 = new lib.podlogka_img();
	this.instance_3.setTransform(276.9,-225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_3},{t:this.instance_2}]}).wait(10));

	// Слой 3
	this.instance_4 = new lib.eye1();
	this.instance_4.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(10));

	// Слой 7
	this.instance_5 = new lib.make1_7();
	this.instance_5.setTransform(55,-12);

	this.instance_6 = new lib.make3_9();
	this.instance_6.setTransform(24.4,43.4);

	this.instance_7 = new lib.make3_7();
	this.instance_7.setTransform(106,35.6);

	this.instance_8 = new lib.make3_6();
	this.instance_8.setTransform(-22.6,45.4);

	this.instance_9 = new lib.make3_5();
	this.instance_9.setTransform(22.4,-39);

	this.instance_10 = new lib.make3_2();
	this.instance_10.setTransform(59.4,188.4);

	this.instance_11 = new lib.make3_4();
	this.instance_11.setTransform(97.4,-17);

	this.instance_12 = new lib.make3_3();
	this.instance_12.setTransform(-13.6,-14.1);

	this.instance_13 = new lib.make3_1();
	this.instance_13.setTransform(-37.6,149.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5}]}).wait(10));

	// Слой 1
	this.instance_14 = new lib.face_img();
	this.instance_14.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600.4);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-561.5,-300,1123,603.5), new cjs.Rectangle(-561.5,-300,1123,613.9)];


(lib.animation3_25 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_34 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(34).call(this.frame_34).wait(1));

	// Слой 4
	this.instance = new lib.podvodka1_2();
	this.instance.setTransform(-40.9,-52.9,0.921,0.921,45);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:47.1,y:-120.9},6).to({rotation:88.7,x:149.1,y:-49.9},7).to({rotation:111.9,x:255.1,y:31},8).to({rotation:66.9,x:330.1,y:-68},6).to({rotation:133.3,x:429.1,y:52,alpha:0.012},6).to({_off:true},1).wait(1));

	// Слой 6
	this.instance_1 = new lib.blesk3();
	this.instance_1.setTransform(357.5,154.2,0.841,0.841);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(35));

	// Слой 2
	this.instance_2 = new lib.podlogka_img();
	this.instance_2.setTransform(-345.1,-225);

	this.instance_3 = new lib.podlogka_img();
	this.instance_3.setTransform(276.9,-225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_3},{t:this.instance_2}]}).wait(35));

	// Слой 3
	this.instance_4 = new lib.eye1();
	this.instance_4.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(35));

	// Слой 8
	this.instance_5 = new lib.make1_7();
	this.instance_5.setTransform(55,-12);
	this.instance_5.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).to({alpha:1},27).wait(8));

	// Слой 7
	this.instance_6 = new lib.make3_9();
	this.instance_6.setTransform(24.4,43.4);

	this.instance_7 = new lib.make3_7();
	this.instance_7.setTransform(106,35.6);

	this.instance_8 = new lib.make3_6();
	this.instance_8.setTransform(-22.6,45.4);

	this.instance_9 = new lib.make3_5();
	this.instance_9.setTransform(22.4,-39);

	this.instance_10 = new lib.make3_2();
	this.instance_10.setTransform(59.4,188.4);

	this.instance_11 = new lib.make3_4();
	this.instance_11.setTransform(97.4,-17);

	this.instance_12 = new lib.make3_3();
	this.instance_12.setTransform(-13.6,-14.1);

	this.instance_13 = new lib.make3_1();
	this.instance_13.setTransform(-37.6,149.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6}]}).wait(35));

	// Слой 1
	this.instance_14 = new lib.face_img();
	this.instance_14.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(35));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600.4);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation3_23 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 4
	this.instance = new lib.podvodka1_2();
	this.instance.setTransform(397.1,-3.6,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:0.92,scaleY:0.92,rotation:45,x:-40.9,y:-52.9},9).wait(1));

	// Слой 8
	this.instance_1 = new lib.podvodka1_1();
	this.instance_1.setTransform(367.4,14.8,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({_off:true},1).wait(9));

	// Слой 6
	this.instance_2 = new lib.blesk3();
	this.instance_2.setTransform(357.5,154.2,0.841,0.841);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(10));

	// Слой 2
	this.instance_3 = new lib.podlogka_img();
	this.instance_3.setTransform(-345.1,-225);

	this.instance_4 = new lib.podlogka_img();
	this.instance_4.setTransform(276.9,-225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_4},{t:this.instance_3}]}).wait(10));

	// Слой 3
	this.instance_5 = new lib.eye1();
	this.instance_5.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(10));

	// Слой 7
	this.instance_6 = new lib.make3_9();
	this.instance_6.setTransform(24.4,43.4);

	this.instance_7 = new lib.make3_7();
	this.instance_7.setTransform(106,35.6);

	this.instance_8 = new lib.make3_6();
	this.instance_8.setTransform(-22.6,45.4);

	this.instance_9 = new lib.make3_5();
	this.instance_9.setTransform(22.4,-39);

	this.instance_10 = new lib.make3_2();
	this.instance_10.setTransform(59.4,188.4);

	this.instance_11 = new lib.make3_4();
	this.instance_11.setTransform(97.4,-17);

	this.instance_12 = new lib.make3_3();
	this.instance_12.setTransform(-13.6,-14.1);

	this.instance_13 = new lib.make3_1();
	this.instance_13.setTransform(-37.6,149.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6}]}).wait(10));

	// Слой 1
	this.instance_14 = new lib.face_img();
	this.instance_14.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600.4);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation3_21 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_29 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(29).call(this.frame_29).wait(1));

	// Слой 4
	this.instance = new lib.pencil4();
	this.instance.setTransform(-21,132.6,1.2,1.2,-45);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:117.5,y:144.6},9).to({x:230,y:111.6},10).to({x:188,y:250.6,alpha:0.012},9).to({_off:true},1).wait(1));

	// Слой 6
	this.instance_1 = new lib.blesk3();
	this.instance_1.setTransform(357.5,154.2,0.841,0.841);

	this.instance_2 = new lib.podvodka1_2();
	this.instance_2.setTransform(397.1,-3.6,0.637,0.637);

	this.instance_3 = new lib.podvodka1_1();
	this.instance_3.setTransform(367.4,14.8,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_3},{t:this.instance_2},{t:this.instance_1}]}).wait(30));

	// Слой 2
	this.instance_4 = new lib.podlogka_img();
	this.instance_4.setTransform(-345.1,-225);

	this.instance_5 = new lib.podlogka_img();
	this.instance_5.setTransform(276.9,-225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_5},{t:this.instance_4}]}).wait(30));

	// Слой 3
	this.instance_6 = new lib.eye1();
	this.instance_6.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(30));

	// Слой 8
	this.instance_7 = new lib.make3_9();
	this.instance_7.setTransform(24.4,43.4);
	this.instance_7.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_7).to({alpha:1},19).wait(11));

	// Слой 7
	this.instance_8 = new lib.make3_7();
	this.instance_8.setTransform(106,35.6);

	this.instance_9 = new lib.make3_6();
	this.instance_9.setTransform(-22.6,45.4);

	this.instance_10 = new lib.make3_5();
	this.instance_10.setTransform(22.4,-39);

	this.instance_11 = new lib.make3_2();
	this.instance_11.setTransform(59.4,188.4);

	this.instance_12 = new lib.make3_4();
	this.instance_12.setTransform(97.4,-17);

	this.instance_13 = new lib.make3_3();
	this.instance_13.setTransform(-13.6,-14.1);

	this.instance_14 = new lib.make3_1();
	this.instance_14.setTransform(-37.6,149.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8}]}).wait(30));

	// Слой 1
	this.instance_15 = new lib.face_img();
	this.instance_15.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(30));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600.4);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-561.5,-300,1123,615), new cjs.Rectangle(-561.5,-300,1123,630.5), new cjs.Rectangle(-561.5,-300,1123,646), new cjs.Rectangle(-561.5,-300,1123,600.4)];


(lib.animation3_19 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 4
	this.instance = new lib.pencil4();
	this.instance.setTransform(310,-6.7);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:1.2,scaleY:1.2,rotation:-45,x:-21,y:132.6},9).wait(1));

	// Слой 6
	this.instance_1 = new lib.blesk3();
	this.instance_1.setTransform(357.5,154.2,0.841,0.841);

	this.instance_2 = new lib.podvodka1_2();
	this.instance_2.setTransform(397.1,-3.6,0.637,0.637);

	this.instance_3 = new lib.podvodka1_1();
	this.instance_3.setTransform(367.4,14.8,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_3},{t:this.instance_2},{t:this.instance_1}]}).wait(10));

	// Слой 2
	this.instance_4 = new lib.podlogka_img();
	this.instance_4.setTransform(-345.1,-225);

	this.instance_5 = new lib.podlogka_img();
	this.instance_5.setTransform(276.9,-225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_5},{t:this.instance_4}]}).wait(10));

	// Слой 3
	this.instance_6 = new lib.eye1();
	this.instance_6.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(10));

	// Слой 7
	this.instance_7 = new lib.make3_7();
	this.instance_7.setTransform(106,35.6);

	this.instance_8 = new lib.make3_6();
	this.instance_8.setTransform(-22.6,45.4);

	this.instance_9 = new lib.make3_5();
	this.instance_9.setTransform(22.4,-39);

	this.instance_10 = new lib.make3_2();
	this.instance_10.setTransform(59.4,188.4);

	this.instance_11 = new lib.make3_4();
	this.instance_11.setTransform(97.4,-17);

	this.instance_12 = new lib.make3_3();
	this.instance_12.setTransform(-13.6,-14.1);

	this.instance_13 = new lib.make3_1();
	this.instance_13.setTransform(-37.6,149.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7}]}).wait(10));

	// Слой 1
	this.instance_14 = new lib.face_img();
	this.instance_14.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600.4);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation3_17 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_29 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(29).call(this.frame_29).wait(1));

	// Слой 4
	this.instance = new lib.pencil2();
	this.instance.setTransform(109.2,179.4,1.367,1.367,-30);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:177.2,y:165.4},9).to({x:217.2,y:139.4},10).to({x:273.2,y:257.4,alpha:0.012},9).to({_off:true},1).wait(1));

	// Слой 6
	this.instance_1 = new lib.pencil4();
	this.instance_1.setTransform(310,-6.7);

	this.instance_2 = new lib.blesk3();
	this.instance_2.setTransform(357.5,154.2,0.841,0.841);

	this.instance_3 = new lib.podvodka1_2();
	this.instance_3.setTransform(397.1,-3.6,0.637,0.637);

	this.instance_4 = new lib.podvodka1_1();
	this.instance_4.setTransform(367.4,14.8,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1}]}).wait(30));

	// Слой 2
	this.instance_5 = new lib.podlogka_img();
	this.instance_5.setTransform(-345.1,-225);

	this.instance_6 = new lib.podlogka_img();
	this.instance_6.setTransform(276.9,-225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_6},{t:this.instance_5}]}).wait(30));

	// Слой 3
	this.instance_7 = new lib.eye1();
	this.instance_7.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(30));

	// Слой 9
	this.instance_8 = new lib.make3_7();
	this.instance_8.setTransform(106,35.6);
	this.instance_8.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_8).to({alpha:1},19).wait(11));

	// Слой 7
	this.instance_9 = new lib.make3_6();
	this.instance_9.setTransform(-22.6,45.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(30));

	// Слой 8
	this.instance_10 = new lib.make3_5();
	this.instance_10.setTransform(22.4,-39);

	this.instance_11 = new lib.make3_2();
	this.instance_11.setTransform(59.4,188.4);

	this.instance_12 = new lib.make3_4();
	this.instance_12.setTransform(97.4,-17);

	this.instance_13 = new lib.make3_3();
	this.instance_13.setTransform(-13.6,-14.1);

	this.instance_14 = new lib.make3_1();
	this.instance_14.setTransform(-37.6,149.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10}]}).wait(30));

	// Слой 1
	this.instance_15 = new lib.face_img();
	this.instance_15.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(30));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,606.7);
p.frameBounds = [rect, new cjs.Rectangle(-561.5,-300,1123,605), new cjs.Rectangle(-561.5,-300,1123,603.5), new cjs.Rectangle(-561.5,-300,1123,601.9), rect=new cjs.Rectangle(-561.5,-300,1123,600.4), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-561.5,-300,1123,605.9), new cjs.Rectangle(-561.5,-300,1123,619), new cjs.Rectangle(-561.5,-300,1123,632.1), new cjs.Rectangle(-561.5,-300,1123,645.2), new cjs.Rectangle(-561.5,-300,1123,658.4), new cjs.Rectangle(-561.5,-300,1123,671.5), new cjs.Rectangle(-561.5,-300,1123,684.7), new cjs.Rectangle(-561.5,-300,1123,600.4)];


(lib.animation3_15 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 4
	this.instance = new lib.pencil2();
	this.instance.setTransform(-245.4,-111.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:1.37,scaleY:1.37,rotation:-30,x:109.2,y:179.4},9).wait(1));

	// Слой 6
	this.instance_1 = new lib.pencil4();
	this.instance_1.setTransform(310,-6.7);

	this.instance_2 = new lib.blesk3();
	this.instance_2.setTransform(357.5,154.2,0.841,0.841);

	this.instance_3 = new lib.podvodka1_2();
	this.instance_3.setTransform(397.1,-3.6,0.637,0.637);

	this.instance_4 = new lib.podvodka1_1();
	this.instance_4.setTransform(367.4,14.8,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1}]}).wait(10));

	// Слой 2
	this.instance_5 = new lib.podlogka_img();
	this.instance_5.setTransform(-345.1,-225);

	this.instance_6 = new lib.podlogka_img();
	this.instance_6.setTransform(276.9,-225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_6},{t:this.instance_5}]}).wait(10));

	// Слой 3
	this.instance_7 = new lib.eye1();
	this.instance_7.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(10));

	// Слой 7
	this.instance_8 = new lib.make3_6();
	this.instance_8.setTransform(-22.6,45.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(10));

	// Слой 8
	this.instance_9 = new lib.make3_5();
	this.instance_9.setTransform(22.4,-39);

	this.instance_10 = new lib.make3_2();
	this.instance_10.setTransform(59.4,188.4);

	this.instance_11 = new lib.make3_4();
	this.instance_11.setTransform(97.4,-17);

	this.instance_12 = new lib.make3_3();
	this.instance_12.setTransform(-13.6,-14.1);

	this.instance_13 = new lib.make3_1();
	this.instance_13.setTransform(-37.6,149.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9}]}).wait(10));

	// Слой 1
	this.instance_14 = new lib.face_img();
	this.instance_14.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600.4);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-561.5,-300,1123,606.7)];


(lib.animation3_13 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_29 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(29).call(this.frame_29).wait(1));

	// Слой 4
	this.instance = new lib.pencil1();
	this.instance.setTransform(-37,178.9,1.459,1.459,-30);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:14},10).to({x:120,y:189.8},12).to({x:218,y:308.8,alpha:0.012},6).to({_off:true},1).wait(1));

	// Слой 6
	this.instance_1 = new lib.pencil2();
	this.instance_1.setTransform(-245.4,-111.5);

	this.instance_2 = new lib.pencil4();
	this.instance_2.setTransform(310,-6.7);

	this.instance_3 = new lib.blesk3();
	this.instance_3.setTransform(357.5,154.2,0.841,0.841);

	this.instance_4 = new lib.podvodka1_2();
	this.instance_4.setTransform(397.1,-3.6,0.637,0.637);

	this.instance_5 = new lib.podvodka1_1();
	this.instance_5.setTransform(367.4,14.8,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1}]}).wait(30));

	// Слой 2
	this.instance_6 = new lib.podlogka_img();
	this.instance_6.setTransform(-345.1,-225);

	this.instance_7 = new lib.podlogka_img();
	this.instance_7.setTransform(276.9,-225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6}]}).wait(30));

	// Слой 3
	this.instance_8 = new lib.eye1();
	this.instance_8.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(30));

	// Слой 7
	this.instance_9 = new lib.make3_6();
	this.instance_9.setTransform(-22.6,46.4);
	this.instance_9.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_9).to({y:45.4,alpha:1},22).wait(8));

	// Слой 8
	this.instance_10 = new lib.make3_5();
	this.instance_10.setTransform(22.4,-39);

	this.instance_11 = new lib.make3_2();
	this.instance_11.setTransform(59.4,188.4);

	this.instance_12 = new lib.make3_4();
	this.instance_12.setTransform(97.4,-17);

	this.instance_13 = new lib.make3_3();
	this.instance_13.setTransform(-13.6,-14.1);

	this.instance_14 = new lib.make3_1();
	this.instance_14.setTransform(-37.6,149.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10}]}).wait(30));

	// Слой 1
	this.instance_15 = new lib.face_img();
	this.instance_15.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(30));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,614.4);
p.frameBounds = [rect, rect=new cjs.Rectangle(-561.5,-300,1123,614.3), rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-561.5,-300,1123,614.4), new cjs.Rectangle(-561.5,-300,1123,615.2), new cjs.Rectangle(-561.5,-300,1123,616.2), new cjs.Rectangle(-561.5,-300,1123,617.1), new cjs.Rectangle(-561.5,-300,1123,618), new cjs.Rectangle(-561.5,-300,1123,618.9), new cjs.Rectangle(-561.5,-300,1123,619.8), new cjs.Rectangle(-561.5,-300,1123,620.7), new cjs.Rectangle(-561.5,-300,1123,621.6), new cjs.Rectangle(-561.5,-300,1123,622.5), new cjs.Rectangle(-561.5,-300,1123,623.5), new cjs.Rectangle(-561.5,-300,1123,624.4), new cjs.Rectangle(-561.5,-300,1123,625.3), new cjs.Rectangle(-561.5,-300,1123,645.1), new cjs.Rectangle(-561.5,-300,1123,664.9), new cjs.Rectangle(-561.5,-300,1123,684.8), new cjs.Rectangle(-561.5,-300,1123,704.6), new cjs.Rectangle(-561.5,-300,1123,724.4), new cjs.Rectangle(-561.5,-300,1123,744.3), new cjs.Rectangle(-561.5,-300,1123,600.4)];


(lib.animation3_11 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 4
	this.instance = new lib.pencil1();
	this.instance.setTransform(-302.9,-111.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:1.46,scaleY:1.46,rotation:-30,x:-37,y:178.9},9).wait(1));

	// Слой 6
	this.instance_1 = new lib.pencil2();
	this.instance_1.setTransform(-245.4,-111.5);

	this.instance_2 = new lib.pencil4();
	this.instance_2.setTransform(310,-6.7);

	this.instance_3 = new lib.blesk3();
	this.instance_3.setTransform(357.5,154.2,0.841,0.841);

	this.instance_4 = new lib.podvodka1_2();
	this.instance_4.setTransform(397.1,-3.6,0.637,0.637);

	this.instance_5 = new lib.podvodka1_1();
	this.instance_5.setTransform(367.4,14.8,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1}]}).wait(10));

	// Слой 2
	this.instance_6 = new lib.podlogka_img();
	this.instance_6.setTransform(-345.1,-225);

	this.instance_7 = new lib.podlogka_img();
	this.instance_7.setTransform(276.9,-225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6}]}).wait(10));

	// Слой 3
	this.instance_8 = new lib.eye1();
	this.instance_8.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(10));

	// Слой 8
	this.instance_9 = new lib.make3_5();
	this.instance_9.setTransform(22.4,-39);

	this.instance_10 = new lib.make3_2();
	this.instance_10.setTransform(59.4,188.4);

	this.instance_11 = new lib.make3_4();
	this.instance_11.setTransform(97.4,-17);

	this.instance_12 = new lib.make3_3();
	this.instance_12.setTransform(-13.6,-14.1);

	this.instance_13 = new lib.make3_1();
	this.instance_13.setTransform(-37.6,149.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9}]}).wait(10));

	// Слой 1
	this.instance_14 = new lib.face_img();
	this.instance_14.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600.4);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-561.5,-300,1123,614.4)];


(lib.animation3_9 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_219 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(219).call(this.frame_219).wait(1));

	// Слой 4
	this.instance = new lib.kist2();
	this.instance.setTransform(-113.7,68.5,0.529,0.529,-143.8);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:-126.7},3).to({x:-115.7},3).to({x:-126.7},3).to({rotation:-113.8,x:-32.7,y:229.5},9).to({x:-25.7,y:212.5},3).to({x:-6,y:219.2},3).to({x:20.3,y:188.2},3).to({x:53.3,y:222.2},3).to({x:79.3,y:203.2},3).to({x:103.3,y:228.2},3).to({x:-1.7,y:131},4).to({x:68.3,y:152},4).to({x:75.3,y:131},3).to({x:94.9,y:135.2},3).to({x:99.9,y:101.2},4).to({x:138.9,y:135.2},5).to({x:159.9,y:89.2},4).to({x:193.9,y:125.2},5).to({x:226.9,y:83.7},4).to({x:261.8,y:123.7},3).to({x:315.8,y:147.7},3).to({x:338,y:218.2},4).to({x:310,y:188.2},4).to({x:263.1,y:219.2},3).to({x:232.1,y:187.2},4).to({x:210.1,y:218.2},4).to({x:188.1},5).to({x:147.1,y:193.2},5).to({rotation:-43.8,x:-35.9,y:59.2},13).to({x:-15.9,y:41.2},4).to({y:6.2},4).to({x:13.1,y:3.1},4).to({x:34.5,y:-20.9},3).to({x:52.5,y:-10.9},3).to({x:87.5,y:-39.2},3).to({x:140.5,y:-10.2},3).to({x:169.5,y:-19.2},3).to({x:187.5,y:18.8},3).to({x:227.5},2).to({y:53.8},3).to({x:201.5},3).to({x:178.5,y:66.8},4).to({x:145.5,y:49.8},3).to({x:98.5,y:75.8},3).to({x:52.5,y:52.8},3).to({x:34.5,y:64.8},3).to({x:-24.5,y:78.8},4).to({x:-32.5,y:38.8},3).to({x:43.5,y:24.5},9).to({x:116.5,y:18.5},10).to({x:217.5,y:33.5},10).to({rotation:-22.6,x:267.5,y:202.5,alpha:0.012},8).to({_off:true},1).wait(1));

	// Слой 7
	this.instance_1 = new lib.shadows6();
	this.instance_1.setTransform(-204,126.3,1.477,1.477);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(9).to({y:270.2,alpha:0.012},9).to({_off:true},1).wait(201));

	// Слой 6
	this.instance_2 = new lib.pencil1();
	this.instance_2.setTransform(-302.9,-111.5);

	this.instance_3 = new lib.pencil2();
	this.instance_3.setTransform(-245.4,-111.5);

	this.instance_4 = new lib.pencil4();
	this.instance_4.setTransform(310,-6.7);

	this.instance_5 = new lib.blesk3();
	this.instance_5.setTransform(357.5,154.2,0.841,0.841);

	this.instance_6 = new lib.podvodka1_2();
	this.instance_6.setTransform(397.1,-3.6,0.637,0.637);

	this.instance_7 = new lib.podvodka1_1();
	this.instance_7.setTransform(367.4,14.8,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2}]}).wait(220));

	// Слой 2
	this.instance_8 = new lib.podlogka_img();
	this.instance_8.setTransform(-345.1,-225);

	this.instance_9 = new lib.podlogka_img();
	this.instance_9.setTransform(276.9,-225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_9},{t:this.instance_8}]}).wait(220));

	// Слой 3
	this.instance_10 = new lib.eye2();
	this.instance_10.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(220));

	// Слой 10
	this.instance_11 = new lib.make3_5();
	this.instance_11.setTransform(22.4,-39);
	this.instance_11.alpha = 0.012;
	this.instance_11._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(120).to({_off:false},0).to({alpha:1},90).wait(10));

	// Слой 9
	this.instance_12 = new lib.make3_2();
	this.instance_12.setTransform(59.4,188.4);
	this.instance_12.alpha = 0.012;
	this.instance_12._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(18).to({_off:false},0).to({alpha:1},89).wait(113));

	// Слой 8
	this.instance_13 = new lib.make3_4();
	this.instance_13.setTransform(97.4,-17);

	this.instance_14 = new lib.make3_3();
	this.instance_14.setTransform(-13.6,-14.1);

	this.instance_15 = new lib.make3_1();
	this.instance_15.setTransform(-37.6,149.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_15},{t:this.instance_14},{t:this.instance_13}]}).wait(220));

	// Слой 1
	this.instance_16 = new lib.face_img();
	this.instance_16.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_16).wait(220));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-561.5,-300,1123,612.5), new cjs.Rectangle(-561.5,-300,1123,628.5), new cjs.Rectangle(-561.5,-300,1123,644.5), new cjs.Rectangle(-561.5,-300,1123,604.6), rect=new cjs.Rectangle(-561.5,-300,1123,600.4), rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-561.5,-300,1123,603), rect=new cjs.Rectangle(-561.5,-300,1123,600.4), rect, rect, rect, new cjs.Rectangle(-561.5,-300,1123,600.6), new cjs.Rectangle(-561.5,-300,1123,609), rect=new cjs.Rectangle(-561.5,-300,1123,600.4), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-561.5,-300,1123,602.5), new cjs.Rectangle(-561.5,-300,1123,624.3), new cjs.Rectangle(-561.5,-300,1123,600.4)];


(lib.animation3_8 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 7
	this.instance = new lib.kist2();
	this.instance.setTransform(167.5,123.5,0.529,0.529,-143.8);
	this.instance.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:-113.7,y:68.5,alpha:1},9).wait(1));

	// Слой 4
	this.instance_1 = new lib.shadows6();
	this.instance_1.setTransform(-273.9,49.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({scaleX:1.48,scaleY:1.48,x:-204,y:126.3},9).wait(1));

	// Слой 6
	this.instance_2 = new lib.pencil1();
	this.instance_2.setTransform(-302.9,-111.5);

	this.instance_3 = new lib.pencil2();
	this.instance_3.setTransform(-245.4,-111.5);

	this.instance_4 = new lib.pencil4();
	this.instance_4.setTransform(310,-6.7);

	this.instance_5 = new lib.blesk3();
	this.instance_5.setTransform(357.5,154.2,0.841,0.841);

	this.instance_6 = new lib.podvodka1_2();
	this.instance_6.setTransform(397.1,-3.6,0.637,0.637);

	this.instance_7 = new lib.podvodka1_1();
	this.instance_7.setTransform(367.4,14.8,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2}]}).wait(10));

	// Слой 2
	this.instance_8 = new lib.podlogka_img();
	this.instance_8.setTransform(-345.1,-225);

	this.instance_9 = new lib.podlogka_img();
	this.instance_9.setTransform(276.9,-225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_9},{t:this.instance_8}]}).wait(10));

	// Слой 3
	this.instance_10 = new lib.eye2();
	this.instance_10.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(10));

	// Слой 9
	this.instance_11 = new lib.make3_4();
	this.instance_11.setTransform(97.4,-17);

	this.instance_12 = new lib.make3_3();
	this.instance_12.setTransform(-13.6,-14.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_12},{t:this.instance_11}]}).wait(10));

	// Слой 8
	this.instance_13 = new lib.make3_1();
	this.instance_13.setTransform(-37.6,149.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(10));

	// Слой 1
	this.instance_14 = new lib.face_img();
	this.instance_14.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation3_6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_219 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(219).call(this.frame_219).wait(1));

	// Слой 4
	this.instance = new lib.kist2();
	this.instance.setTransform(117.5,121.5,0.529,0.529,-143.8);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:112.5},3).to({x:117.5},3).to({rotation:-44.5,x:-21.5,y:54.5},5).to({x:21.5,y:-0.5},12).to({x:77.5,y:80.5},12).to({x:135.5,y:-10.2},12).to({x:199.5,y:62.8},16).to({x:83.5,y:20.8},17).to({x:-32.5,y:77.8},18).to({x:83.5,y:21.8},12).to({rotation:-143.8,x:29.5,y:121.5},8).to({x:39.5},3).to({x:29.5},3).to({x:39.5},3).to({rotation:-53.8,x:148.5,y:62.5},6).to({x:161,y:-15.5},10).to({x:202,y:53.5},11).to({x:215,y:-2.1},11).to({x:251,y:19.9},12).to({x:202,y:55.9},10).to({x:168,y:-31.1},10).to({x:151,y:61.9},10).to({x:278,y:219.9,alpha:0.012},11).to({_off:true},1).wait(1));

	// Слой 7
	this.instance_1 = new lib.shadows1();
	this.instance_1.setTransform(31,178,1.649,1.649);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(207).to({y:310,alpha:0.012},11).to({_off:true},1).wait(1));

	// Слой 6
	this.instance_2 = new lib.pencil1();
	this.instance_2.setTransform(-302.9,-111.5);

	this.instance_3 = new lib.pencil2();
	this.instance_3.setTransform(-245.4,-111.5);

	this.instance_4 = new lib.pencil4();
	this.instance_4.setTransform(310,-6.7);

	this.instance_5 = new lib.shadows6();
	this.instance_5.setTransform(-273.9,49.3);

	this.instance_6 = new lib.blesk3();
	this.instance_6.setTransform(357.5,154.2,0.841,0.841);

	this.instance_7 = new lib.podvodka1_2();
	this.instance_7.setTransform(397.1,-3.6,0.637,0.637);

	this.instance_8 = new lib.podvodka1_1();
	this.instance_8.setTransform(367.4,14.8,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2}]}).wait(220));

	// Слой 2
	this.instance_9 = new lib.podlogka_img();
	this.instance_9.setTransform(-345.1,-225);

	this.instance_10 = new lib.podlogka_img();
	this.instance_10.setTransform(276.9,-225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_10},{t:this.instance_9}]}).wait(220));

	// Слой 3
	this.instance_11 = new lib.eye2();
	this.instance_11.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(220));

	// Слой 10
	this.instance_12 = new lib.make3_4();
	this.instance_12.setTransform(97.4,-17);
	this.instance_12.alpha = 0.012;
	this.instance_12._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(133).to({_off:false},0).to({alpha:1},74).wait(13));

	// Слой 9
	this.instance_13 = new lib.make3_3();
	this.instance_13.setTransform(-13.6,-14.1);
	this.instance_13.alpha = 0.012;
	this.instance_13._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(11).to({_off:false},0).to({alpha:1},99).wait(110));

	// Слой 8
	this.instance_14 = new lib.make3_1();
	this.instance_14.setTransform(-37.6,149.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(220));

	// Слой 1
	this.instance_15 = new lib.face_img();
	this.instance_15.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(220));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-561.5,-300,1123,608.9), new cjs.Rectangle(-561.5,-300,1123,620.9), new cjs.Rectangle(-561.5,-300,1123,632.9), new cjs.Rectangle(-561.5,-300,1123,644.9), new cjs.Rectangle(-561.5,-300,1123,656.9), new cjs.Rectangle(-561.5,-300,1123,668.9), new cjs.Rectangle(-561.5,-300,1123,680.9), new cjs.Rectangle(-561.5,-300,1123,692.9), new cjs.Rectangle(-561.5,-300,1123,600)];


(lib.animation3_5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 4
	this.instance = new lib.kist2();
	this.instance.setTransform(167.5,123.5,0.529,0.529,-143.8);
	this.instance.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:117.5,y:121.5,alpha:1},9).wait(1));

	// Слой 7
	this.instance_1 = new lib.shadows1();
	this.instance_1.setTransform(-273.9,161.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({scaleX:1.65,scaleY:1.65,x:31,y:178},9).wait(1));

	// Слой 6
	this.instance_2 = new lib.pencil1();
	this.instance_2.setTransform(-302.9,-111.5);

	this.instance_3 = new lib.pencil2();
	this.instance_3.setTransform(-245.4,-111.5);

	this.instance_4 = new lib.pencil4();
	this.instance_4.setTransform(310,-6.7);

	this.instance_5 = new lib.shadows6();
	this.instance_5.setTransform(-273.9,49.3);

	this.instance_6 = new lib.blesk3();
	this.instance_6.setTransform(357.5,154.2,0.841,0.841);

	this.instance_7 = new lib.podvodka1_2();
	this.instance_7.setTransform(397.1,-3.6,0.637,0.637);

	this.instance_8 = new lib.podvodka1_1();
	this.instance_8.setTransform(367.4,14.8,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2}]}).wait(10));

	// Слой 2
	this.instance_9 = new lib.podlogka_img();
	this.instance_9.setTransform(-345.1,-225);

	this.instance_10 = new lib.podlogka_img();
	this.instance_10.setTransform(276.9,-225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_10},{t:this.instance_9}]}).wait(10));

	// Слой 3
	this.instance_11 = new lib.eye2();
	this.instance_11.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(10));

	// Слой 8
	this.instance_12 = new lib.make3_1();
	this.instance_12.setTransform(-37.6,149.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(10));

	// Слой 1
	this.instance_13 = new lib.face_img();
	this.instance_13.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation3_3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_119 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(119).call(this.frame_119).wait(1));

	// Слой 7
	this.instance = new lib.kist1();
	this.instance.setTransform(-9.6,166.9,1.275,1.275,-75);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:-99,x:-17.6,y:112.9},4).to({rotation:-75,x:-9.6,y:166.9},4).to({rotation:-99,x:-17.6,y:112.9},4).to({x:-160,y:244.8},10).to({x:-39.6,y:225.8},10).to({x:43.4,y:128.9},11).to({x:221.4},11).to({x:291.4,y:225.8},11).to({x:184.4,y:206.8},11).to({x:65.4,y:221.8},11).to({x:193.4,y:244.8},12).to({x:44.4},12).to({x:106.4,y:358.8,alpha:0.012},7).to({_off:true},1).wait(1));

	// Слой 4
	this.instance_1 = new lib.rouge8();
	this.instance_1.setTransform(-120.6,114,1.7,1.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(12).to({y:296,alpha:0.012},9).to({_off:true},1).wait(98));

	// Слой 6
	this.instance_2 = new lib.pencil1();
	this.instance_2.setTransform(-302.9,-111.5);

	this.instance_3 = new lib.pencil2();
	this.instance_3.setTransform(-245.4,-111.5);

	this.instance_4 = new lib.pencil4();
	this.instance_4.setTransform(310,-6.7);

	this.instance_5 = new lib.shadows1();
	this.instance_5.setTransform(-273.9,161.5);

	this.instance_6 = new lib.shadows6();
	this.instance_6.setTransform(-273.9,49.3);

	this.instance_7 = new lib.blesk3();
	this.instance_7.setTransform(357.5,154.2,0.841,0.841);

	this.instance_8 = new lib.podvodka1_2();
	this.instance_8.setTransform(397.1,-3.6,0.637,0.637);

	this.instance_9 = new lib.podvodka1_1();
	this.instance_9.setTransform(367.4,14.8,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2}]}).wait(120));

	// Слой 2
	this.instance_10 = new lib.podlogka_img();
	this.instance_10.setTransform(-345.1,-225);

	this.instance_11 = new lib.podlogka_img();
	this.instance_11.setTransform(276.9,-225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_11},{t:this.instance_10}]}).wait(120));

	// Слой 3
	this.instance_12 = new lib.eye3();
	this.instance_12.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(120));

	// Слой 8
	this.instance_13 = new lib.make3_1();
	this.instance_13.setTransform(-37.6,149.5);
	this.instance_13.alpha = 0.012;
	this.instance_13._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(22).to({_off:false},0).to({alpha:1},89).wait(9));

	// Слой 1
	this.instance_14 = new lib.face_img();
	this.instance_14.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(120));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-561.5,-300,1123,606.9), new cjs.Rectangle(-561.5,-300,1123,627.1), new cjs.Rectangle(-561.5,-300,1123,647.3), new cjs.Rectangle(-561.5,-300,1123,667.6), new cjs.Rectangle(-561.5,-300,1123,687.8), rect=new cjs.Rectangle(-561.5,-300,1123,600), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-561.5,-300,1123,615.9), new cjs.Rectangle(-561.5,-300,1123,632.1), new cjs.Rectangle(-561.5,-300,1123,648.4), new cjs.Rectangle(-561.5,-300,1123,664.7), new cjs.Rectangle(-561.5,-300,1123,681), new cjs.Rectangle(-561.5,-300,1123,697.3), new cjs.Rectangle(-561.5,-300,1123,714), new cjs.Rectangle(-561.5,-300,1123,600)];


(lib.animation3_2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 7
	this.instance = new lib.kist1();
	this.instance.setTransform(211.4,234.4,1.275,1.275,-45);
	this.instance.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:-75,x:-9.6,y:166.9,alpha:1},9).wait(1));

	// Слой 4
	this.instance_1 = new lib.rouge8();
	this.instance_1.setTransform(361,-159);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({scaleX:1.7,scaleY:1.7,x:-120.6,y:114},9).wait(1));

	// Слой 6
	this.instance_2 = new lib.pencil1();
	this.instance_2.setTransform(-302.9,-111.5);

	this.instance_3 = new lib.pencil2();
	this.instance_3.setTransform(-245.4,-111.5);

	this.instance_4 = new lib.pencil4();
	this.instance_4.setTransform(310,-6.7);

	this.instance_5 = new lib.shadows1();
	this.instance_5.setTransform(-273.9,161.5);

	this.instance_6 = new lib.shadows6();
	this.instance_6.setTransform(-273.9,49.3);

	this.instance_7 = new lib.blesk3();
	this.instance_7.setTransform(357.5,154.2,0.841,0.841);

	this.instance_8 = new lib.podvodka1_2();
	this.instance_8.setTransform(397.1,-3.6,0.637,0.637);

	this.instance_9 = new lib.podvodka1_1();
	this.instance_9.setTransform(367.4,14.8,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2}]}).wait(10));

	// Слой 2
	this.instance_10 = new lib.podlogka_img();
	this.instance_10.setTransform(-345.1,-225);

	this.instance_11 = new lib.podlogka_img();
	this.instance_11.setTransform(276.9,-225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_11},{t:this.instance_10}]}).wait(10));

	// Слой 3
	this.instance_12 = new lib.eye3();
	this.instance_12.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(10));

	// Слой 1
	this.instance_13 = new lib.face_img();
	this.instance_13.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,664.7);
p.frameBounds = [rect, new cjs.Rectangle(-561.5,-300,1123,651.6), new cjs.Rectangle(-561.5,-300,1123,638.6), new cjs.Rectangle(-561.5,-300,1123,625.3), new cjs.Rectangle(-561.5,-300,1123,611.1), rect=new cjs.Rectangle(-561.5,-300,1123,600), rect, rect, rect, rect];


(lib.animation2_25 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_64 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(64).call(this.frame_64).wait(1));

	// Слой 4
	this.instance = new lib.gubka();
	this.instance.setTransform(-2.5,252.5,0.479,0.479,15);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:0.38,scaleY:0.38,x:1.5,y:244.5},3).to({scaleX:0.48,scaleY:0.48,x:-2.5,y:252.5},3).to({scaleX:0.38,scaleY:0.38,x:1.5,y:244.5},3).to({scaleX:0.48,scaleY:0.48,x:-2.5,y:252.5},3).to({scaleX:0.38,scaleY:0.38,x:1.5,y:244.5},3).to({scaleX:0.4,scaleY:0.4,x:-57.5,y:92.5},7).to({x:92.5},11).to({x:227.1,y:14.5},14).to({x:297.1,y:184.3,alpha:0.012},10).to({_off:true},1).wait(7));

	// Слой 6
	this.instance_1 = new lib.blesk6();
	this.instance_1.setTransform(26.2,195.1,1.177,1.177);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(15).to({y:312.1,alpha:0.012},11).to({_off:true},1).wait(38));

	// Слой 9
	this.instance_2 = new lib.podlogka();
	this.instance_2.setTransform(40.9,0);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(47).to({alpha:0.012},16).to({_off:true},1).wait(1));

	// бровь
	this.instance_3 = new lib.make2_7();
	this.instance_3.setTransform(152.4,-193);

	this.instance_4 = new lib.make2_6();
	this.instance_4.setTransform(45.5,-187.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_4},{t:this.instance_3}]}).wait(65));

	// Слой 3
	this.instance_5 = new lib.eye1();
	this.instance_5.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(65));

	// Слой 7
	this.instance_6 = new lib.make2_4();
	this.instance_6.setTransform(83,52);
	this.instance_6.alpha = 0.012;
	this.instance_6._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(22).to({_off:false},0).to({alpha:1},25).wait(18));

	// Слой 8
	this.instance_7 = new lib.make2_5();
	this.instance_7.setTransform(60,-19);

	this.instance_8 = new lib.make2_3();
	this.instance_8.setTransform(46.4,-1.6);

	this.instance_9 = new lib.make2_2();
	this.instance_9.setTransform(54.4,8);

	this.instance_10 = new lib.make2_1();
	this.instance_10.setTransform(38.9,-11.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7}]}).wait(65));

	// Слой 1
	this.instance_11 = new lib.face_img();
	this.instance_11.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(65));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,613.9);
p.frameBounds = [rect, new cjs.Rectangle(-561.5,-300,1123,607), new cjs.Rectangle(-561.5,-300,1123,600.2), new cjs.Rectangle(-561.5,-300,1123,600), new cjs.Rectangle(-561.5,-300,1123,600.3), new cjs.Rectangle(-561.5,-300,1123,607), new cjs.Rectangle(-561.5,-300,1123,613.9), new cjs.Rectangle(-561.5,-300,1123,607), new cjs.Rectangle(-561.5,-300,1123,600.2), new cjs.Rectangle(-561.5,-300,1123,600), new cjs.Rectangle(-561.5,-300,1123,600.3), new cjs.Rectangle(-561.5,-300,1123,607), new cjs.Rectangle(-561.5,-300,1123,613.9), new cjs.Rectangle(-561.5,-300,1123,607), new cjs.Rectangle(-561.5,-300,1123,600.2), rect=new cjs.Rectangle(-561.5,-300,1123,600), rect, rect, new cjs.Rectangle(-561.5,-300,1123,607.6), new cjs.Rectangle(-561.5,-300,1123,618.3), new cjs.Rectangle(-561.5,-300,1123,628.9), new cjs.Rectangle(-561.5,-300,1123,639.5), new cjs.Rectangle(-561.5,-300,1123,650.1), new cjs.Rectangle(-561.5,-300,1123,660.8), new cjs.Rectangle(-561.5,-300,1123,671.4), new cjs.Rectangle(-561.5,-300,1123,682), new cjs.Rectangle(-561.5,-300,1123,692.7), rect=new cjs.Rectangle(-561.5,-300,1123,600), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation2_23 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 4
	this.instance = new lib.gubka();
	this.instance.setTransform(-172.5,160.3,0.479,0.479,15);
	this.instance.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:-2.5,y:252.5,alpha:1},9).wait(1));

	// Слой 6
	this.instance_1 = new lib.blesk6();
	this.instance_1.setTransform(356.5,125.5,0.841,0.841);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({scaleX:1.18,scaleY:1.18,x:26.2,y:195.1},9).wait(1));

	// Слой 2
	this.instance_2 = new lib.podlogka_img();
	this.instance_2.setTransform(-345.1,-225);

	this.instance_3 = new lib.podlogka_img();
	this.instance_3.setTransform(276.9,-225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_3},{t:this.instance_2}]}).wait(10));

	// бровь
	this.instance_4 = new lib.make2_7();
	this.instance_4.setTransform(152.4,-193);

	this.instance_5 = new lib.make2_6();
	this.instance_5.setTransform(45.5,-187.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_5},{t:this.instance_4}]}).wait(10));

	// Слой 3
	this.instance_6 = new lib.eye1();
	this.instance_6.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(10));

	// Слой 8
	this.instance_7 = new lib.make2_5();
	this.instance_7.setTransform(60,-19);

	this.instance_8 = new lib.make2_3();
	this.instance_8.setTransform(46.4,-1.6);

	this.instance_9 = new lib.make2_2();
	this.instance_9.setTransform(54.4,8);

	this.instance_10 = new lib.make2_1();
	this.instance_10.setTransform(38.9,-11.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7}]}).wait(10));

	// Слой 1
	this.instance_11 = new lib.face_img();
	this.instance_11.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-561.5,-300,1123,603.5), new cjs.Rectangle(-561.5,-300,1123,613.9)];


(lib.animation2_21 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_69 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(69).call(this.frame_69).wait(1));

	// Слой 4
	this.instance = new lib.podvodka1_3();
	this.instance.setTransform(-75.7,80.4,0.637,0.637,135);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:5.3,y:12},7).to({x:137.5,y:0.9},20).to({x:215.5,y:22.9},17).to({x:270.9,y:26.9},15).to({x:283.9,y:103.9,alpha:0.012},9).to({_off:true},1).wait(1));

	// Слой 6
	this.instance_1 = new lib.blesk6();
	this.instance_1.setTransform(356.5,125.5,0.841,0.841);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(70));

	// Слой 2
	this.instance_2 = new lib.podlogka_img();
	this.instance_2.setTransform(-345.1,-225);

	this.instance_3 = new lib.podlogka_img();
	this.instance_3.setTransform(276.9,-225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_3},{t:this.instance_2}]}).wait(70));

	// бровь
	this.instance_4 = new lib.make2_7();
	this.instance_4.setTransform(152.4,-193);

	this.instance_5 = new lib.make2_6();
	this.instance_5.setTransform(45.5,-187.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_5},{t:this.instance_4}]}).wait(70));

	// Слой 3
	this.instance_6 = new lib.eye1();
	this.instance_6.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(70));

	// Слой 7
	this.instance_7 = new lib.make2_5();
	this.instance_7.setTransform(60,-19);
	this.instance_7.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_7).to({alpha:1},59).wait(11));

	// Слой 8
	this.instance_8 = new lib.make2_3();
	this.instance_8.setTransform(46.4,-1.6);

	this.instance_9 = new lib.make2_2();
	this.instance_9.setTransform(54.4,8);

	this.instance_10 = new lib.make2_1();
	this.instance_10.setTransform(38.9,-11.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_10},{t:this.instance_9},{t:this.instance_8}]}).wait(70));

	// Слой 1
	this.instance_11 = new lib.face_img();
	this.instance_11.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(70));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation2_19 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 4
	this.instance = new lib.podvodka1_3();
	this.instance.setTransform(396.5,-84.6,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:135,x:-75.7,y:80.4},9).wait(1));

	// Слой 9
	this.instance_1 = new lib.podvodka1_1();
	this.instance_1.setTransform(366.8,-66.2,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({_off:true},1).wait(9));

	// Слой 6
	this.instance_2 = new lib.blesk6();
	this.instance_2.setTransform(356.5,125.5,0.841,0.841);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(10));

	// Слой 2
	this.instance_3 = new lib.podlogka_img();
	this.instance_3.setTransform(-345.1,-225);

	this.instance_4 = new lib.podlogka_img();
	this.instance_4.setTransform(276.9,-225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_4},{t:this.instance_3}]}).wait(10));

	// бровь
	this.instance_5 = new lib.make2_7();
	this.instance_5.setTransform(152.4,-193);

	this.instance_6 = new lib.make2_6();
	this.instance_6.setTransform(45.5,-187.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_6},{t:this.instance_5}]}).wait(10));

	// Слой 3
	this.instance_7 = new lib.eye1();
	this.instance_7.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(10));

	// Слой 7
	this.instance_8 = new lib.make2_3();
	this.instance_8.setTransform(46.4,-1.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(10));

	// Слой 8
	this.instance_9 = new lib.make2_2();
	this.instance_9.setTransform(54.4,8);

	this.instance_10 = new lib.make2_1();
	this.instance_10.setTransform(38.9,-11.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_10},{t:this.instance_9}]}).wait(10));

	// Слой 1
	this.instance_11 = new lib.face_img();
	this.instance_11.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation2_17 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_119 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(119).call(this.frame_119).wait(1));

	// Слой 4
	this.instance = new lib.pencil4();
	this.instance.setTransform(-52.9,92.5,1,1,-51.7);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:29,y:-8.9},10).to({x:127,y:-24.9},17).to({x:229,y:4.1},14).to({x:320,y:-10.9},11).to({x:251,y:83.1},12).to({x:124,y:125.1},15).to({x:6,y:114.3},20).to({x:-43.9,y:109.3},11).to({x:135.1,y:221.3,alpha:0.012},8).to({_off:true},1).wait(1));

	// Слой 6
	this.instance_1 = new lib.blesk6();
	this.instance_1.setTransform(356.5,125.5,0.841,0.841);

	this.instance_2 = new lib.podvodka1_3();
	this.instance_2.setTransform(396.5,-84.6,0.637,0.637);

	this.instance_3 = new lib.podvodka1_1();
	this.instance_3.setTransform(366.8,-66.2,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_3},{t:this.instance_2},{t:this.instance_1}]}).wait(120));

	// Слой 2
	this.instance_4 = new lib.podlogka_img();
	this.instance_4.setTransform(-345.1,-225);

	this.instance_5 = new lib.podlogka_img();
	this.instance_5.setTransform(276.9,-225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_5},{t:this.instance_4}]}).wait(120));

	// бровь
	this.instance_6 = new lib.make2_7();
	this.instance_6.setTransform(152.4,-193);

	this.instance_7 = new lib.make2_6();
	this.instance_7.setTransform(45.5,-187.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6}]}).wait(120));

	// Слой 3
	this.instance_8 = new lib.eye2();
	this.instance_8.setTransform(18,11);

	this.instance_9 = new lib.eye1();
	this.instance_9.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_8}]}).to({state:[{t:this.instance_9}]},119).wait(1));

	// Слой 7
	this.instance_10 = new lib.make2_3();
	this.instance_10.setTransform(46.4,-1.6);
	this.instance_10.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_10).to({alpha:1},110).wait(10));

	// Слой 8
	this.instance_11 = new lib.make2_2();
	this.instance_11.setTransform(54.4,8);

	this.instance_12 = new lib.make2_1();
	this.instance_12.setTransform(38.9,-11.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_12},{t:this.instance_11}]}).wait(120));

	// Слой 1
	this.instance_13 = new lib.face_img();
	this.instance_13.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(120));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation2_16 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 4
	this.instance = new lib.pencil4();
	this.instance.setTransform(309,-92.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:-51.7,x:-52.9,y:92.5},9).wait(1));

	// Слой 6
	this.instance_1 = new lib.blesk6();
	this.instance_1.setTransform(356.5,125.5,0.841,0.841);

	this.instance_2 = new lib.podvodka1_3();
	this.instance_2.setTransform(396.5,-84.6,0.637,0.637);

	this.instance_3 = new lib.podvodka1_1();
	this.instance_3.setTransform(366.8,-66.2,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_3},{t:this.instance_2},{t:this.instance_1}]}).wait(10));

	// Слой 2
	this.instance_4 = new lib.podlogka_img();
	this.instance_4.setTransform(-345.1,-225);

	this.instance_5 = new lib.podlogka_img();
	this.instance_5.setTransform(276.9,-225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_5},{t:this.instance_4}]}).wait(10));

	// бровь
	this.instance_6 = new lib.make2_7();
	this.instance_6.setTransform(152.4,-193);

	this.instance_7 = new lib.make2_6();
	this.instance_7.setTransform(45.5,-187.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6}]}).wait(10));

	// Слой 3
	this.instance_8 = new lib.eye2();
	this.instance_8.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(10));

	// Слой 8
	this.instance_9 = new lib.make2_2();
	this.instance_9.setTransform(54.4,8);

	this.instance_10 = new lib.make2_1();
	this.instance_10.setTransform(38.9,-11.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_10},{t:this.instance_9}]}).wait(10));

	// Слой 1
	this.instance_11 = new lib.face_img();
	this.instance_11.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation2_14 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_119 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(119).call(this.frame_119).wait(1));

	// Слой 4
	this.instance = new lib.kist2();
	this.instance.setTransform(33.5,115.9,0.529,0.529,-143.8);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:24.5},3).to({x:34.5},3).to({x:24.5},3).to({x:35.5},3).to({rotation:-38.8,x:5.5,y:130.9},8).to({x:93.5,y:151.9},15).to({x:239.5,y:95.9},13).to({x:-66.5},5).to({x:46.5,y:-5.1},15).to({x:219.7,y:8.3},18).to({x:299.7,y:-7.7},8).to({x:-55.3,y:87.3},3).to({x:54.7,y:13.3},11).to({x:335.7,y:148.1,alpha:0.012},10).to({_off:true},1).wait(1));

	// Слой 7
	this.instance_1 = new lib.shadows5();
	this.instance_1.setTransform(18,183.4,1.338,1.338);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(20).to({y:271.4,alpha:0.012},8).to({_off:true},1).wait(91));

	// Слой 6
	this.instance_2 = new lib.pencil4();
	this.instance_2.setTransform(309,-92.5);

	this.instance_3 = new lib.blesk6();
	this.instance_3.setTransform(356.5,125.5,0.841,0.841);

	this.instance_4 = new lib.podvodka1_3();
	this.instance_4.setTransform(396.5,-84.6,0.637,0.637);

	this.instance_5 = new lib.podvodka1_1();
	this.instance_5.setTransform(366.8,-66.2,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2}]}).wait(120));

	// Слой 2
	this.instance_6 = new lib.podlogka_img();
	this.instance_6.setTransform(-345.1,-225);

	this.instance_7 = new lib.podlogka_img();
	this.instance_7.setTransform(276.9,-225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6}]}).wait(120));

	// бровь
	this.instance_8 = new lib.make2_7();
	this.instance_8.setTransform(152.4,-193);

	this.instance_9 = new lib.make2_6();
	this.instance_9.setTransform(45.5,-187.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_9},{t:this.instance_8}]}).wait(120));

	// Слой 3
	this.instance_10 = new lib.eye2();
	this.instance_10.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(120));

	// Слой 9
	this.instance_11 = new lib.make2_2();
	this.instance_11.setTransform(54.4,8);
	this.instance_11.alpha = 0.012;
	this.instance_11._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(19).to({_off:false},0).to({alpha:1},89).wait(12));

	// Слой 8
	this.instance_12 = new lib.make2_1();
	this.instance_12.setTransform(38.9,-11.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(120));

	// Слой 1
	this.instance_13 = new lib.face_img();
	this.instance_13.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(120));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-561.5,-300,1123,605.7), new cjs.Rectangle(-561.5,-300,1123,616.7), new cjs.Rectangle(-561.5,-300,1123,627.7), new cjs.Rectangle(-561.5,-300,1123,638.7), rect=new cjs.Rectangle(-561.5,-300,1123,600), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation2_13 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 4
	this.instance = new lib.kist2();
	this.instance.setTransform(167.5,123.5,0.529,0.529,-143.8);
	this.instance.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:33.5,y:115.9,alpha:1},9).wait(1));

	// Слой 7
	this.instance_1 = new lib.shadows5();
	this.instance_1.setTransform(-273.9,157.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({scaleX:1.34,scaleY:1.34,x:18,y:183.4},9).wait(1));

	// Слой 6
	this.instance_2 = new lib.pencil4();
	this.instance_2.setTransform(309,-92.5);

	this.instance_3 = new lib.blesk6();
	this.instance_3.setTransform(356.5,125.5,0.841,0.841);

	this.instance_4 = new lib.podvodka1_3();
	this.instance_4.setTransform(396.5,-84.6,0.637,0.637);

	this.instance_5 = new lib.podvodka1_1();
	this.instance_5.setTransform(366.8,-66.2,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2}]}).wait(10));

	// Слой 2
	this.instance_6 = new lib.podlogka_img();
	this.instance_6.setTransform(-345.1,-225);

	this.instance_7 = new lib.podlogka_img();
	this.instance_7.setTransform(276.9,-225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6}]}).wait(10));

	// бровь
	this.instance_8 = new lib.make2_7();
	this.instance_8.setTransform(152.4,-193);

	this.instance_9 = new lib.make2_6();
	this.instance_9.setTransform(45.5,-187.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_9},{t:this.instance_8}]}).wait(10));

	// Слой 3
	this.instance_10 = new lib.eye2();
	this.instance_10.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(10));

	// Слой 8
	this.instance_11 = new lib.make2_1();
	this.instance_11.setTransform(38.9,-11.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(10));

	// Слой 1
	this.instance_12 = new lib.face_img();
	this.instance_12.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation2_11 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_119 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(119).call(this.frame_119).wait(1));

	// Слой 4
	this.instance = new lib.kist2();
	this.instance.setTransform(33.5,115.9,0.529,0.529,-143.8);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:42.5},3).to({x:34.5},3).to({x:44.5},3).to({rotation:-15.7,x:-71.5,y:90.9},9).to({rotation:-15.7,x:62.5,y:35.9},15).to({x:-80.5,y:91.9},15).to({x:60.5,y:42.9},16).to({x:195.5,y:57.9},15).to({x:72.5,y:114.9},14).to({x:-83.5,y:75.9},16).to({x:-221.5,y:237.1,alpha:0.012},9).to({_off:true},1).wait(1));

	// Слой 7
	this.instance_1 = new lib.shadows6();
	this.instance_1.setTransform(31,180.5,1.444,1.444);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(9).to({y:289.5,alpha:0.012},9).to({_off:true},1).wait(101));

	// Слой 6
	this.instance_2 = new lib.shadows5();
	this.instance_2.setTransform(-273.9,157.2);

	this.instance_3 = new lib.pencil4();
	this.instance_3.setTransform(309,-92.5);

	this.instance_4 = new lib.blesk6();
	this.instance_4.setTransform(356.5,125.5,0.841,0.841);

	this.instance_5 = new lib.podvodka1_3();
	this.instance_5.setTransform(396.5,-84.6,0.637,0.637);

	this.instance_6 = new lib.podvodka1_1();
	this.instance_6.setTransform(366.8,-66.2,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2}]}).wait(120));

	// Слой 2
	this.instance_7 = new lib.podlogka_img();
	this.instance_7.setTransform(-345.1,-225);

	this.instance_8 = new lib.podlogka_img();
	this.instance_8.setTransform(276.9,-225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_8},{t:this.instance_7}]}).wait(120));

	// бровь
	this.instance_9 = new lib.make2_7();
	this.instance_9.setTransform(152.4,-193);

	this.instance_10 = new lib.make2_6();
	this.instance_10.setTransform(45.5,-187.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_10},{t:this.instance_9}]}).wait(120));

	// Слой 3
	this.instance_11 = new lib.eye2();
	this.instance_11.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(120));

	// Слой 8
	this.instance_12 = new lib.make2_1();
	this.instance_12.setTransform(38.9,-11.7);
	this.instance_12.alpha = 0.012;
	this.instance_12._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(18).to({_off:false},0).to({alpha:1},91).wait(11));

	// Слой 1
	this.instance_13 = new lib.face_img();
	this.instance_13.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(120));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-561.5,-300,1123,601.5), new cjs.Rectangle(-561.5,-300,1123,613.6), new cjs.Rectangle(-561.5,-300,1123,625.7), new cjs.Rectangle(-561.5,-300,1123,637.9), new cjs.Rectangle(-561.5,-300,1123,650), new cjs.Rectangle(-561.5,-300,1123,662.1), rect=new cjs.Rectangle(-561.5,-300,1123,600), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-561.5,-300,1123,605.5), new cjs.Rectangle(-561.5,-300,1123,623.4), new cjs.Rectangle(-561.5,-300,1123,641.3), new cjs.Rectangle(-561.5,-300,1123,659.4), new cjs.Rectangle(-561.5,-300,1123,600)];


(lib.animation2_10 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 4
	this.instance = new lib.kist2();
	this.instance.setTransform(167.5,123.5,0.529,0.529,-143.8);
	this.instance.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:33.5,y:115.9,alpha:1},9).wait(1));

	// Слой 7
	this.instance_1 = new lib.shadows6();
	this.instance_1.setTransform(-273.9,49.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({scaleX:1.44,scaleY:1.44,x:31,y:180.5},9).wait(1));

	// Слой 6
	this.instance_2 = new lib.shadows5();
	this.instance_2.setTransform(-273.9,157.2);

	this.instance_3 = new lib.pencil4();
	this.instance_3.setTransform(309,-92.5);

	this.instance_4 = new lib.blesk6();
	this.instance_4.setTransform(356.5,125.5,0.841,0.841);

	this.instance_5 = new lib.podvodka1_3();
	this.instance_5.setTransform(396.5,-84.6,0.637,0.637);

	this.instance_6 = new lib.podvodka1_1();
	this.instance_6.setTransform(366.8,-66.2,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2}]}).wait(10));

	// Слой 2
	this.instance_7 = new lib.podlogka_img();
	this.instance_7.setTransform(-345.1,-225);

	this.instance_8 = new lib.podlogka_img();
	this.instance_8.setTransform(276.9,-225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_8},{t:this.instance_7}]}).wait(10));

	// бровь
	this.instance_9 = new lib.make2_7();
	this.instance_9.setTransform(152.4,-193);

	this.instance_10 = new lib.make2_6();
	this.instance_10.setTransform(45.5,-187.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_10},{t:this.instance_9}]}).wait(10));

	// Слой 3
	this.instance_11 = new lib.eye3();
	this.instance_11.setTransform(18,11);

	this.instance_12 = new lib.eye2();
	this.instance_12.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_11}]}).to({state:[{t:this.instance_12}]},9).wait(1));

	// Слой 1
	this.instance_13 = new lib.face_img();
	this.instance_13.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation2_8 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_49 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(49).call(this.frame_49).wait(1));

	// Слой 4
	this.instance = new lib.pencil5();
	this.instance.setTransform(139.5,-100.5,1.367,1.367,-30);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:198.5,y:-115.5},8).to({x:305.8,y:-36.5},10).to({x:218.8,y:-109.5},11).to({x:148.8,y:-103.8},13).to({x:436.8,y:178.2,alpha:0.012},6).to({_off:true},1).wait(1));

	// Слой 6
	this.instance_1 = new lib.shadows5();
	this.instance_1.setTransform(-273.9,157.2);

	this.instance_2 = new lib.pencil4();
	this.instance_2.setTransform(309,-92.5);

	this.instance_3 = new lib.shadows6();
	this.instance_3.setTransform(-273.9,49.3);

	this.instance_4 = new lib.blesk6();
	this.instance_4.setTransform(356.5,125.5,0.841,0.841);

	this.instance_5 = new lib.podvodka1_3();
	this.instance_5.setTransform(396.5,-84.6,0.637,0.637);

	this.instance_6 = new lib.podvodka1_1();
	this.instance_6.setTransform(366.8,-66.2,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1}]}).wait(50));

	// Слой 2
	this.instance_7 = new lib.podlogka_img();
	this.instance_7.setTransform(-345.1,-225);

	this.instance_8 = new lib.podlogka_img();
	this.instance_8.setTransform(276.9,-225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_8},{t:this.instance_7}]}).wait(50));

	// Слой 8
	this.instance_9 = new lib.make2_7();
	this.instance_9.setTransform(152.4,-193);
	this.instance_9.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_9).to({alpha:1},42).wait(8));

	// Слой 7
	this.instance_10 = new lib.make2_6();
	this.instance_10.setTransform(45.5,-187.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(50));

	// Слой 3
	this.instance_11 = new lib.eye3();
	this.instance_11.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(50));

	// Слой 1
	this.instance_12 = new lib.face_img();
	this.instance_12.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(50));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-561.5,-300,1123,605.4), new cjs.Rectangle(-561.5,-300,1123,600)];


(lib.animation2_6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 4
	this.instance = new lib.pencil5();
	this.instance.setTransform(-245.4,-111.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:1.37,scaleY:1.37,rotation:-30,x:139.5,y:-100.5},9).wait(1));

	// Слой 6
	this.instance_1 = new lib.shadows5();
	this.instance_1.setTransform(-273.9,157.2);

	this.instance_2 = new lib.pencil4();
	this.instance_2.setTransform(309,-92.5);

	this.instance_3 = new lib.shadows6();
	this.instance_3.setTransform(-273.9,49.3);

	this.instance_4 = new lib.blesk6();
	this.instance_4.setTransform(356.5,125.5,0.841,0.841);

	this.instance_5 = new lib.podvodka1_3();
	this.instance_5.setTransform(396.5,-84.6,0.637,0.637);

	this.instance_6 = new lib.podvodka1_1();
	this.instance_6.setTransform(366.8,-66.2,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1}]}).wait(10));

	// Слой 2
	this.instance_7 = new lib.podlogka_img();
	this.instance_7.setTransform(-345.1,-225);

	this.instance_8 = new lib.podlogka_img();
	this.instance_8.setTransform(276.9,-225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_8},{t:this.instance_7}]}).wait(10));

	// Слой 7
	this.instance_9 = new lib.make2_6();
	this.instance_9.setTransform(45.5,-187.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(10));

	// Слой 3
	this.instance_10 = new lib.eye3();
	this.instance_10.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(10));

	// Слой 1
	this.instance_11 = new lib.face_img();
	this.instance_11.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation2_4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_64 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(64).call(this.frame_64).wait(1));

	// Слой 4
	this.instance = new lib.pencil3();
	this.instance.setTransform(-55,24.4,1.459,1.459,-15);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:-92,y:-26.6},4).to({x:126,y:-82.6},19).to({x:277,y:-23.6},8).to({x:170,y:-93.6},8).to({x:-91,y:-40.6},18).to({x:179,y:98.4,alpha:0.012},6).to({_off:true},1).wait(1));

	// Слой 7
	this.instance_1 = new lib.make2_6();
	this.instance_1.setTransform(45.5,-187.5);
	this.instance_1.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({alpha:1},57).wait(8));

	// Слой 6
	this.instance_2 = new lib.shadows5();
	this.instance_2.setTransform(-273.9,157.2);

	this.instance_3 = new lib.pencil5();
	this.instance_3.setTransform(-245.4,-111.5);

	this.instance_4 = new lib.pencil4();
	this.instance_4.setTransform(309,-92.5);

	this.instance_5 = new lib.shadows6();
	this.instance_5.setTransform(-273.9,49.3);

	this.instance_6 = new lib.blesk6();
	this.instance_6.setTransform(356.5,125.5,0.841,0.841);

	this.instance_7 = new lib.podvodka1_3();
	this.instance_7.setTransform(396.5,-84.6,0.637,0.637);

	this.instance_8 = new lib.podvodka1_1();
	this.instance_8.setTransform(366.8,-66.2,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2}]}).wait(65));

	// Слой 2
	this.instance_9 = new lib.podlogka_img();
	this.instance_9.setTransform(-345.1,-225);

	this.instance_10 = new lib.podlogka_img();
	this.instance_10.setTransform(276.9,-225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_10},{t:this.instance_9}]}).wait(65));

	// Слой 3
	this.instance_11 = new lib.eye3();
	this.instance_11.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(65));

	// Слой 1
	this.instance_12 = new lib.face_img();
	this.instance_12.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(65));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation2_2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 4
	this.instance = new lib.pencil3();
	this.instance.setTransform(-302.9,-111.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:1.46,scaleY:1.46,rotation:-15,x:-55,y:24.4},9).wait(1));

	// Слой 6
	this.instance_1 = new lib.shadows5();
	this.instance_1.setTransform(-273.9,157.2);

	this.instance_2 = new lib.pencil5();
	this.instance_2.setTransform(-245.4,-111.5);

	this.instance_3 = new lib.pencil4();
	this.instance_3.setTransform(309,-92.5);

	this.instance_4 = new lib.shadows6();
	this.instance_4.setTransform(-273.9,49.3);

	this.instance_5 = new lib.blesk6();
	this.instance_5.setTransform(356.5,125.5,0.841,0.841);

	this.instance_6 = new lib.podvodka1_3();
	this.instance_6.setTransform(396.5,-84.6,0.637,0.637);

	this.instance_7 = new lib.podvodka1_1();
	this.instance_7.setTransform(366.8,-66.2,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1}]}).wait(10));

	// Слой 2
	this.instance_8 = new lib.podlogka_img();
	this.instance_8.setTransform(-345.1,-225);

	this.instance_9 = new lib.podlogka_img();
	this.instance_9.setTransform(276.9,-225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_9},{t:this.instance_8}]}).wait(10));

	// Слой 3
	this.instance_10 = new lib.eye3();
	this.instance_10.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(10));

	// Слой 1
	this.instance_11 = new lib.face_img();
	this.instance_11.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation1_40 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_64 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(64).call(this.frame_64).wait(1));

	// Слой 6
	this.instance = new lib.podvodka1_2();
	this.instance.setTransform(-200.9,108.4,0.892,0.892,-135);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:-96.5,y:34.4},16).to({x:41.5,y:52.4},20).to({x:99.5,y:76.4},11).to({x:139.5,y:65.4},7).to({x:212.5,y:160.4,alpha:0.012},9).to({_off:true},1).wait(1));

	// Слой 2
	this.instance_1 = new lib.podlogka();
	this.instance_1.setTransform(40.9,0);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(47).to({alpha:0.012},16).to({_off:true},1).wait(1));

	// бровь
	this.instance_2 = new lib.make1_9();
	this.instance_2.setTransform(156.5,-193);

	this.instance_3 = new lib.make1_8();
	this.instance_3.setTransform(45.5,-187.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_3},{t:this.instance_2}]}).wait(65));

	// Слой 3
	this.instance_4 = new lib.eye1();
	this.instance_4.setTransform(18,11);

	this.instance_5 = new lib.eye3();
	this.instance_5.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_4}]}).to({state:[{t:this.instance_5}]},64).wait(1));

	// Слой 4
	this.instance_6 = new lib.make1_7();
	this.instance_6.setTransform(50.5,-5.5);
	this.instance_6.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_6).to({alpha:1},54).wait(11));

	// розовые тени
	this.instance_7 = new lib.make1_6();
	this.instance_7.setTransform(48.5,-17.5);

	this.instance_8 = new lib.make1_3();
	this.instance_8.setTransform(27.5,47.3);

	this.instance_9 = new lib.make1_2();
	this.instance_9.setTransform(53.5,44.3);

	this.instance_10 = new lib.make1_5();
	this.instance_10.setTransform(211.4,-83.6);

	this.instance_11 = new lib.make1_4();
	this.instance_11.setTransform(210,-84.5);

	this.instance_12 = new lib.make1_1();
	this.instance_12.setTransform(31,-28.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7}]}).wait(65));

	// Слой 1
	this.instance_13 = new lib.face_img();
	this.instance_13.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(65));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation1_38 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 6
	this.instance = new lib.podvodka1_2();
	this.instance.setTransform(403.1,35.4,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:0.89,scaleY:0.89,rotation:-135,x:-200.9,y:108.4},9).wait(1));

	// Слой 4
	this.instance_1 = new lib.podvodka1_1();
	this.instance_1.setTransform(373.4,53.8,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({_off:true},1).wait(9));

	// Слой 2
	this.instance_2 = new lib.podlogka_img();
	this.instance_2.setTransform(-345.1,-225);

	this.instance_3 = new lib.podlogka_img();
	this.instance_3.setTransform(276.9,-225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_3},{t:this.instance_2}]}).wait(10));

	// бровь
	this.instance_4 = new lib.make1_9();
	this.instance_4.setTransform(156.5,-193);

	this.instance_5 = new lib.make1_8();
	this.instance_5.setTransform(45.5,-187.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_5},{t:this.instance_4}]}).wait(10));

	// Слой 3
	this.instance_6 = new lib.eye1();
	this.instance_6.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(10));

	// розовые тени
	this.instance_7 = new lib.make1_6();
	this.instance_7.setTransform(48.5,-17.5);

	this.instance_8 = new lib.make1_3();
	this.instance_8.setTransform(27.5,47.3);

	this.instance_9 = new lib.make1_2();
	this.instance_9.setTransform(53.5,44.3);

	this.instance_10 = new lib.make1_5();
	this.instance_10.setTransform(211.4,-83.6);

	this.instance_11 = new lib.make1_4();
	this.instance_11.setTransform(210,-84.5);

	this.instance_12 = new lib.make1_1();
	this.instance_12.setTransform(31,-28.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7}]}).wait(10));

	// Слой 1
	this.instance_13 = new lib.face_img();
	this.instance_13.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation1_36 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_89 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(89).call(this.frame_89).wait(1));

	// Слой 7
	this.instance = new lib.gubka();
	this.instance.setTransform(-2.5,252.5,0.479,0.479,15);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:0.4,scaleY:0.4,x:12.7,y:236.5},3).to({scaleX:0.48,scaleY:0.48,x:-2.5,y:252.5},3).to({scaleX:0.4,scaleY:0.4,x:12.7,y:236.5},3).to({scaleX:0.48,scaleY:0.48,x:-138.5,y:-12.5},5).to({x:-38.5,y:-80.5},10).to({x:98.4,y:-98.5},11).to({x:226.4,y:-52.1},11).to({x:141.4,y:68.8},10).to({x:-6.6,y:108.8},10).to({x:-118.6,y:80.8},14).to({x:-212.5,y:217.7,alpha:0.012},8).to({_off:true},1).wait(1));

	// Слой 4
	this.instance_1 = new lib.blesk4();
	this.instance_1.setTransform(31.5,203.4,1.075,1.075);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(14).to({y:342.4,alpha:0.012},9).to({_off:true},1).wait(66));

	// Слой 6
	this.instance_2 = new lib.podvodka1_2();
	this.instance_2.setTransform(403.1,35.4,0.637,0.637);

	this.instance_3 = new lib.podvodka1_1();
	this.instance_3.setTransform(373.4,53.8,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_3},{t:this.instance_2}]}).wait(90));

	// Слой 2
	this.instance_4 = new lib.podlogka_img();
	this.instance_4.setTransform(-345.1,-225);

	this.instance_5 = new lib.podlogka_img();
	this.instance_5.setTransform(276.9,-225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_5},{t:this.instance_4}]}).wait(90));

	// бровь
	this.instance_6 = new lib.make1_9();
	this.instance_6.setTransform(156.5,-193);

	this.instance_7 = new lib.make1_8();
	this.instance_7.setTransform(45.5,-187.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6}]}).wait(90));

	// Слой 3
	this.instance_8 = new lib.eye1();
	this.instance_8.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(90));

	// Слой 8
	this.instance_9 = new lib.make1_6();
	this.instance_9.setTransform(48.5,-17.5);
	this.instance_9.alpha = 0.012;
	this.instance_9._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(14).to({_off:false},0).to({alpha:1},66).wait(10));

	// розовые тени
	this.instance_10 = new lib.make1_3();
	this.instance_10.setTransform(27.5,47.3);

	this.instance_11 = new lib.make1_2();
	this.instance_11.setTransform(53.5,44.3);

	this.instance_12 = new lib.make1_5();
	this.instance_12.setTransform(211.4,-83.6);

	this.instance_13 = new lib.make1_4();
	this.instance_13.setTransform(210,-84.5);

	this.instance_14 = new lib.make1_1();
	this.instance_14.setTransform(31,-28.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10}]}).wait(90));

	// Слой 1
	this.instance_15 = new lib.face_img();
	this.instance_15.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(90));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,613.9);
p.frameBounds = [rect, new cjs.Rectangle(-561.5,-300,1123,605.2), rect=new cjs.Rectangle(-561.5,-300,1123,600), rect, rect, new cjs.Rectangle(-561.5,-300,1123,605.2), new cjs.Rectangle(-561.5,-300,1123,613.9), new cjs.Rectangle(-561.5,-300,1123,605.2), rect=new cjs.Rectangle(-561.5,-300,1123,600), rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-561.5,-300,1123,607.9), new cjs.Rectangle(-561.5,-300,1123,623.3), new cjs.Rectangle(-561.5,-300,1123,638.7), new cjs.Rectangle(-561.5,-300,1123,654.2), new cjs.Rectangle(-561.5,-300,1123,669.6), new cjs.Rectangle(-561.5,-300,1123,685), new cjs.Rectangle(-561.5,-300,1123,700.5), new cjs.Rectangle(-561.5,-300,1123,716), rect=new cjs.Rectangle(-561.5,-300,1123,600), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation1_34 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 7
	this.instance = new lib.gubka();
	this.instance.setTransform(-172.5,160.3,0.479,0.479,15);
	this.instance.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:-2.5,y:252.5,alpha:1},9).wait(1));

	// Слой 4
	this.instance_1 = new lib.blesk4();
	this.instance_1.setTransform(355.5,156.4,0.841,0.841);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({scaleX:1.08,scaleY:1.08,x:31.5,y:203.4},9).wait(1));

	// Слой 6
	this.instance_2 = new lib.podvodka1_2();
	this.instance_2.setTransform(403.1,35.4,0.637,0.637);

	this.instance_3 = new lib.podvodka1_1();
	this.instance_3.setTransform(373.4,53.8,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_3},{t:this.instance_2}]}).wait(10));

	// Слой 2
	this.instance_4 = new lib.podlogka_img();
	this.instance_4.setTransform(-345.1,-225);

	this.instance_5 = new lib.podlogka_img();
	this.instance_5.setTransform(276.9,-225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_5},{t:this.instance_4}]}).wait(10));

	// бровь
	this.instance_6 = new lib.make1_9();
	this.instance_6.setTransform(156.5,-193);

	this.instance_7 = new lib.make1_8();
	this.instance_7.setTransform(45.5,-187.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6}]}).wait(10));

	// Слой 3
	this.instance_8 = new lib.eye1();
	this.instance_8.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(10));

	// розовые тени
	this.instance_9 = new lib.make1_3();
	this.instance_9.setTransform(27.5,47.3);

	this.instance_10 = new lib.make1_2();
	this.instance_10.setTransform(53.5,44.3);

	this.instance_11 = new lib.make1_5();
	this.instance_11.setTransform(211.4,-83.6);

	this.instance_12 = new lib.make1_4();
	this.instance_12.setTransform(210,-84.5);

	this.instance_13 = new lib.make1_1();
	this.instance_13.setTransform(31,-28.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9}]}).wait(10));

	// Слой 1
	this.instance_14 = new lib.face_img();
	this.instance_14.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-561.5,-300,1123,603.5), new cjs.Rectangle(-561.5,-300,1123,613.9)];


(lib.animation1_32 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_59 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(59).call(this.frame_59).wait(1));

	// Слой 4
	this.instance = new lib.pencil4();
	this.instance.setTransform(-156,135.3,1,1,30);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:-118,y:130.3},9).to({x:-20,y:147.3},20).to({x:105,y:107.2},21).to({x:192.7,y:198.2,alpha:0.012},8).to({_off:true},1).wait(1));

	// Слой 6
	this.instance_1 = new lib.blesk4();
	this.instance_1.setTransform(355.5,156.4,0.841,0.841);

	this.instance_2 = new lib.podvodka1_2();
	this.instance_2.setTransform(403.1,35.4,0.637,0.637);

	this.instance_3 = new lib.podvodka1_1();
	this.instance_3.setTransform(373.4,53.8,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_3},{t:this.instance_2},{t:this.instance_1}]}).wait(60));

	// Слой 2
	this.instance_4 = new lib.podlogka_img();
	this.instance_4.setTransform(-345.1,-225);

	this.instance_5 = new lib.podlogka_img();
	this.instance_5.setTransform(276.9,-225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_5},{t:this.instance_4}]}).wait(60));

	// бровь
	this.instance_6 = new lib.make1_9();
	this.instance_6.setTransform(156.5,-193);

	this.instance_7 = new lib.make1_8();
	this.instance_7.setTransform(45.5,-187.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6}]}).wait(60));

	// Слой 3
	this.instance_8 = new lib.eye1();
	this.instance_8.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(60));

	// Слой 7
	this.instance_9 = new lib.make1_3();
	this.instance_9.setTransform(27.5,47.3);
	this.instance_9.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_9).to({alpha:1},50).wait(10));

	// голубые тени
	this.instance_10 = new lib.make1_2();
	this.instance_10.setTransform(53.5,44.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(60));

	// розовые тени
	this.instance_11 = new lib.make1_5();
	this.instance_11.setTransform(211.4,-83.6);

	this.instance_12 = new lib.make1_4();
	this.instance_12.setTransform(210,-84.5);

	this.instance_13 = new lib.make1_1();
	this.instance_13.setTransform(31,-28.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_13},{t:this.instance_12},{t:this.instance_11}]}).wait(60));

	// Слой 1
	this.instance_14 = new lib.face_img();
	this.instance_14.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(60));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation1_30 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 4
	this.instance = new lib.pencil4();
	this.instance.setTransform(373,-114.7);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:30,x:-156,y:135.3},9).wait(1));

	// Слой 6
	this.instance_1 = new lib.blesk4();
	this.instance_1.setTransform(355.5,156.4,0.841,0.841);

	this.instance_2 = new lib.podvodka1_2();
	this.instance_2.setTransform(403.1,35.4,0.637,0.637);

	this.instance_3 = new lib.podvodka1_1();
	this.instance_3.setTransform(373.4,53.8,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_3},{t:this.instance_2},{t:this.instance_1}]}).wait(10));

	// Слой 2
	this.instance_4 = new lib.podlogka_img();
	this.instance_4.setTransform(-345.1,-225);

	this.instance_5 = new lib.podlogka_img();
	this.instance_5.setTransform(276.9,-225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_5},{t:this.instance_4}]}).wait(10));

	// бровь
	this.instance_6 = new lib.make1_9();
	this.instance_6.setTransform(156.5,-193);

	this.instance_7 = new lib.make1_8();
	this.instance_7.setTransform(45.5,-187.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6}]}).wait(10));

	// Слой 3
	this.instance_8 = new lib.eye1();
	this.instance_8.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(10));

	// голубые тени
	this.instance_9 = new lib.make1_2();
	this.instance_9.setTransform(53.5,44.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(10));

	// розовые тени
	this.instance_10 = new lib.make1_5();
	this.instance_10.setTransform(211.4,-83.6);

	this.instance_11 = new lib.make1_4();
	this.instance_11.setTransform(210,-84.5);

	this.instance_12 = new lib.make1_1();
	this.instance_12.setTransform(31,-28.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_12},{t:this.instance_11},{t:this.instance_10}]}).wait(10));

	// Слой 1
	this.instance_13 = new lib.face_img();
	this.instance_13.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation1_28 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_79 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(79).call(this.frame_79).wait(1));

	// Слой 4
	this.instance = new lib.kist2();
	this.instance.setTransform(33.5,115.9,0.529,0.529,-143.8);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:41.5},3).to({x:32.5},3).to({x:42.5},3).to({rotation:-34.2,x:0.5,y:131.5},6).to({x:104.5,y:150.5},12).to({x:208.5,y:112.5},12).to({x:111.5,y:148.5},13).to({x:9.5,y:121.5},16).to({x:-44.5,y:238.4,alpha:0.012},9).to({_off:true},1).wait(2));

	// Слой 7
	this.instance_1 = new lib.shadows6();
	this.instance_1.setTransform(31,180.5,1.444,1.444);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(68).to({y:315.5,alpha:0.012},9).wait(3));

	// Слой 6
	this.instance_2 = new lib.pencil4();
	this.instance_2.setTransform(373,-114.7);

	this.instance_3 = new lib.blesk4();
	this.instance_3.setTransform(355.5,156.4,0.841,0.841);

	this.instance_4 = new lib.podvodka1_2();
	this.instance_4.setTransform(403.1,35.4,0.637,0.637);

	this.instance_5 = new lib.podvodka1_1();
	this.instance_5.setTransform(373.4,53.8,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2}]}).wait(80));

	// Слой 2
	this.instance_6 = new lib.podlogka_img();
	this.instance_6.setTransform(-345.1,-225);

	this.instance_7 = new lib.podlogka_img();
	this.instance_7.setTransform(276.9,-225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6}]}).wait(80));

	// бровь
	this.instance_8 = new lib.make1_9();
	this.instance_8.setTransform(156.5,-193);

	this.instance_9 = new lib.make1_8();
	this.instance_9.setTransform(45.5,-187.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_9},{t:this.instance_8}]}).wait(80));

	// Слой 3
	this.instance_10 = new lib.eye1();
	this.instance_10.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(80));

	// Слой 8
	this.instance_11 = new lib.make1_2();
	this.instance_11.setTransform(53.5,44.3);
	this.instance_11.alpha = 0.012;
	this.instance_11._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(15).to({_off:false},0).to({alpha:1},53).wait(12));

	// розовые тени
	this.instance_12 = new lib.make1_5();
	this.instance_12.setTransform(211.4,-83.6);

	this.instance_13 = new lib.make1_4();
	this.instance_13.setTransform(210,-84.5);

	this.instance_14 = new lib.make1_1();
	this.instance_14.setTransform(31,-28.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_14},{t:this.instance_13},{t:this.instance_12}]}).wait(80));

	// Слой 1
	this.instance_15 = new lib.face_img();
	this.instance_15.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(80));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-561.5,-300,1123,613.1), new cjs.Rectangle(-561.5,-300,1123,628.1), new cjs.Rectangle(-561.5,-300,1123,643.1), new cjs.Rectangle(-561.5,-300,1123,658.1), new cjs.Rectangle(-561.5,-300,1123,673.1), rect=new cjs.Rectangle(-561.5,-300,1123,688.1), rect, rect];


(lib.animation1_27 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 4
	this.instance = new lib.kist2();
	this.instance.setTransform(167.5,123.5,0.529,0.529,-143.8);
	this.instance.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:33.5,y:115.9,alpha:1},9).wait(1));

	// Слой 7
	this.instance_1 = new lib.shadows6();
	this.instance_1.setTransform(-273.9,49.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({scaleX:1.44,scaleY:1.44,x:31,y:180.5},9).wait(1));

	// Слой 6
	this.instance_2 = new lib.pencil4();
	this.instance_2.setTransform(373,-114.7);

	this.instance_3 = new lib.blesk4();
	this.instance_3.setTransform(355.5,156.4,0.841,0.841);

	this.instance_4 = new lib.podvodka1_2();
	this.instance_4.setTransform(403.1,35.4,0.637,0.637);

	this.instance_5 = new lib.podvodka1_1();
	this.instance_5.setTransform(373.4,53.8,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2}]}).wait(10));

	// Слой 2
	this.instance_6 = new lib.podlogka_img();
	this.instance_6.setTransform(-345.1,-225);

	this.instance_7 = new lib.podlogka_img();
	this.instance_7.setTransform(276.9,-225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6}]}).wait(10));

	// бровь
	this.instance_8 = new lib.make1_9();
	this.instance_8.setTransform(156.5,-193);

	this.instance_9 = new lib.make1_8();
	this.instance_9.setTransform(45.5,-187.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_9},{t:this.instance_8}]}).wait(10));

	// Слой 3
	this.instance_10 = new lib.eye1();
	this.instance_10.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(10));

	// розовые тени
	this.instance_11 = new lib.make1_5();
	this.instance_11.setTransform(211.4,-83.6);

	this.instance_12 = new lib.make1_4();
	this.instance_12.setTransform(210,-84.5);

	this.instance_13 = new lib.make1_1();
	this.instance_13.setTransform(31,-28.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_13},{t:this.instance_12},{t:this.instance_11}]}).wait(10));

	// Слой 1
	this.instance_14 = new lib.face_img();
	this.instance_14.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation1_25 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_29 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(29).call(this.frame_29).wait(1));

	// Слой 7
	this.instance = new lib.pencil3();
	this.instance.setTransform(106,-14.7,1,1,45);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:94,y:13.3},5).to({x:125},4).to({x:151.4,y:35.7},5).to({x:159,y:0.7},6).to({x:227,y:109.6,alpha:0.012},8).to({_off:true},1).wait(1));

	// Слой 6
	this.instance_1 = new lib.pencil4();
	this.instance_1.setTransform(373,-114.7);

	this.instance_2 = new lib.shadows6();
	this.instance_2.setTransform(-273.9,49.3);

	this.instance_3 = new lib.blesk4();
	this.instance_3.setTransform(355.5,156.4,0.841,0.841);

	this.instance_4 = new lib.podvodka1_2();
	this.instance_4.setTransform(403.1,35.4,0.637,0.637);

	this.instance_5 = new lib.podvodka1_1();
	this.instance_5.setTransform(373.4,53.8,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1}]}).wait(30));

	// Слой 2
	this.instance_6 = new lib.podlogka_img();
	this.instance_6.setTransform(-345.1,-225);

	this.instance_7 = new lib.podlogka_img();
	this.instance_7.setTransform(276.9,-225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6}]}).wait(30));

	// бровь
	this.instance_8 = new lib.make1_9();
	this.instance_8.setTransform(156.5,-193);

	this.instance_9 = new lib.make1_8();
	this.instance_9.setTransform(45.5,-187.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_9},{t:this.instance_8}]}).wait(30));

	// Слой 3
	this.instance_10 = new lib.eye2();
	this.instance_10.setTransform(18,11);

	this.instance_11 = new lib.eye1();
	this.instance_11.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_10}]}).to({state:[{t:this.instance_11}]},29).wait(1));

	// Слой 8 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	var mask_graphics_0 = new cjs.Graphics().p("A42irIE+uKIBeAhIAehVMAv4AQzIlbPdg");
	var mask_graphics_1 = new cjs.Graphics().p("A45ikIE+uKIBeAhIAehVMAv5AQzIlcPdg");
	var mask_graphics_2 = new cjs.Graphics().p("A47idIE9uKIBfAhIAdhVMAv5AQzIlbPdg");
	var mask_graphics_3 = new cjs.Graphics().p("A4+iWIE9uKIBfAhIAehUMAv4AQyIlbPdg");
	var mask_graphics_4 = new cjs.Graphics().p("A5BiOIE+uKIBeAhIAehVMAv4AQzIlbPdg");
	var mask_graphics_5 = new cjs.Graphics().p("A5EiHIE+uKIBeAhIAehVMAv5AQzIlcPdg");
	var mask_graphics_6 = new cjs.Graphics().p("A5GiAIE9uKIBfAhIAdhVMAv5AQzIlbPdg");
	var mask_graphics_7 = new cjs.Graphics().p("A5Jh5IE9uKIBfAhIAehUMAv4AQyIlbPdg");
	var mask_graphics_8 = new cjs.Graphics().p("A5MhxIE+uKIBeAhIAehVMAv4AQxIlbPfg");
	var mask_graphics_9 = new cjs.Graphics().p("A5PhqIE+uKIBeAhIAehVMAv5AQxIlcPfg");
	var mask_graphics_10 = new cjs.Graphics().p("A5RhjIE9uKIBfAhIAdhVMAv5AQxIlbPfg");
	var mask_graphics_11 = new cjs.Graphics().p("A5UhcIE9uKIBfAhIAehUMAv4AQwIlbPfg");
	var mask_graphics_12 = new cjs.Graphics().p("A5XhUIE+uKIBeAhIAehVMAv4AQxIlbPfg");
	var mask_graphics_13 = new cjs.Graphics().p("A5ahNIE+uKIBeAhIAehVMAv5AQxIlcPfg");
	var mask_graphics_14 = new cjs.Graphics().p("A5chKIE9uKIBfAiIAdhVMAv5AQwIlbPfg");
	var mask_graphics_15 = new cjs.Graphics().p("A5fhKIE9uKIBfAiIAehVMAv4AQwIlbPfg");
	var mask_graphics_16 = new cjs.Graphics().p("A5ihKIE+uKIBeAiIAehVMAv4AQwIlbPfg");
	var mask_graphics_17 = new cjs.Graphics().p("A5lhKIE+uKIBeAiIAehVMAv5AQwIlcPfg");
	var mask_graphics_18 = new cjs.Graphics().p("A5nhKIE9uKIBfAiIAdhVMAv5AQwIlbPfg");
	var mask_graphics_19 = new cjs.Graphics().p("A5qhKIE9uKIBfAiIAehVMAv4AQwIlbPfg");
	var mask_graphics_20 = new cjs.Graphics().p("A5thKIE+uKIBeAiIAehVMAv4AQwIlbPfg");
	var mask_graphics_21 = new cjs.Graphics().p("A5thKIE+uKIBeAiIAehVMAv4AQwIlbPfg");

	this.timeline.addTween(cjs.Tween.get(mask).to({graphics:mask_graphics_0,x:191.7,y:-113.1}).wait(1).to({graphics:mask_graphics_1,x:191.4,y:-112.3}).wait(1).to({graphics:mask_graphics_2,x:191.1,y:-111.6}).wait(1).to({graphics:mask_graphics_3,x:190.9,y:-110.9}).wait(1).to({graphics:mask_graphics_4,x:190.6,y:-110.2}).wait(1).to({graphics:mask_graphics_5,x:190.3,y:-109.4}).wait(1).to({graphics:mask_graphics_6,x:190,y:-108.7}).wait(1).to({graphics:mask_graphics_7,x:189.8,y:-108}).wait(1).to({graphics:mask_graphics_8,x:189.5,y:-107.3}).wait(1).to({graphics:mask_graphics_9,x:189.2,y:-106.5}).wait(1).to({graphics:mask_graphics_10,x:188.9,y:-105.8}).wait(1).to({graphics:mask_graphics_11,x:188.7,y:-105.1}).wait(1).to({graphics:mask_graphics_12,x:188.4,y:-104.4}).wait(1).to({graphics:mask_graphics_13,x:188.1,y:-103.6}).wait(1).to({graphics:mask_graphics_14,x:187.8,y:-102.6}).wait(1).to({graphics:mask_graphics_15,x:187.6,y:-101.1}).wait(1).to({graphics:mask_graphics_16,x:187.3,y:-99.7}).wait(1).to({graphics:mask_graphics_17,x:187,y:-98.2}).wait(1).to({graphics:mask_graphics_18,x:186.7,y:-96.8}).wait(1).to({graphics:mask_graphics_19,x:186.5,y:-95.3}).wait(1).to({graphics:mask_graphics_20,x:186.2,y:-93.9}).wait(1).to({graphics:mask_graphics_21,x:186.2,y:-93.9}).wait(9));

	// Слой 4
	this.instance_12 = new lib.make1_5();
	this.instance_12.setTransform(211.4,-83.6);

	this.instance_12.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(30));

	// розовые тени
	this.instance_13 = new lib.make1_4();
	this.instance_13.setTransform(210,-84.5);

	this.instance_14 = new lib.make1_1();
	this.instance_14.setTransform(31,-28.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_14},{t:this.instance_13}]}).wait(30));

	// Слой 1
	this.instance_15 = new lib.face_img();
	this.instance_15.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(30));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation1_23 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 7
	this.instance = new lib.pencil3();
	this.instance.setTransform(315,-114.7);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:45,x:106,y:-14.7},9).wait(1));

	// Слой 8 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("A42irIE+uKIBeAhIAehVMAv4AQzIlbPdg");
	mask.setTransform(191.7,-113.1);

	// Слой 4
	this.instance_1 = new lib.make1_5();
	this.instance_1.setTransform(211.4,-83.6);

	this.instance_1.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(10));

	// Слой 6
	this.instance_2 = new lib.pencil4();
	this.instance_2.setTransform(373,-114.7);

	this.instance_3 = new lib.shadows6();
	this.instance_3.setTransform(-273.9,49.3);

	this.instance_4 = new lib.blesk4();
	this.instance_4.setTransform(355.5,156.4,0.841,0.841);

	this.instance_5 = new lib.podvodka1_2();
	this.instance_5.setTransform(403.1,35.4,0.637,0.637);

	this.instance_6 = new lib.podvodka1_1();
	this.instance_6.setTransform(373.4,53.8,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2}]}).wait(10));

	// Слой 2
	this.instance_7 = new lib.podlogka_img();
	this.instance_7.setTransform(-345.1,-225);

	this.instance_8 = new lib.podlogka_img();
	this.instance_8.setTransform(276.9,-225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_8},{t:this.instance_7}]}).wait(10));

	// бровь
	this.instance_9 = new lib.make1_9();
	this.instance_9.setTransform(156.5,-193);

	this.instance_10 = new lib.make1_8();
	this.instance_10.setTransform(45.5,-187.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_10},{t:this.instance_9}]}).wait(10));

	// Слой 3
	this.instance_11 = new lib.eye2();
	this.instance_11.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(10));

	// розовые тени
	this.instance_12 = new lib.make1_4();
	this.instance_12.setTransform(210,-84.5);

	this.instance_13 = new lib.make1_1();
	this.instance_13.setTransform(31,-28.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_13},{t:this.instance_12}]}).wait(10));

	// Слой 1
	this.instance_14 = new lib.face_img();
	this.instance_14.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation1_21 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_39 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(39).call(this.frame_39).wait(1));

	// Слой 7
	this.instance = new lib.pencil2();
	this.instance.setTransform(146.5,-26.9,1,1,30);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:116.5},5).to({x:179.5,y:-15.9},3).to({x:208.5,y:0.2},7).to({x:194.5,y:11.2},4).to({x:111.5,y:-31.9},4).to({x:127.5,y:0.2},6).to({x:-19.5,y:-18.6,alpha:0.012},9).to({_off:true},1).wait(1));

	// Слой 8 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	var mask_graphics_0 = new cjs.Graphics().p("A3clBIE+uKIBeAhIAehVMAv4AQzIlbPdg");
	var mask_graphics_1 = new cjs.Graphics().p("A3fk8IE+uKIBeAhIAehVMAv4AQzIlbPdg");
	var mask_graphics_2 = new cjs.Graphics().p("A3ik3IE+uKIBeAhIAehVMAv4AQzIlbPdg");
	var mask_graphics_3 = new cjs.Graphics().p("A3lkyIE9uKIBfAhIAehVMAv4AQzIlbPdg");
	var mask_graphics_4 = new cjs.Graphics().p("A3oktIE9uKIBfAhIAdhVMAv5AQzIlbPdg");
	var mask_graphics_5 = new cjs.Graphics().p("A3rkoIE9uJIBfAhIAdhVMAv5AQzIlbPcg");
	var mask_graphics_6 = new cjs.Graphics().p("A3ukiIE9uKIBeAhIAehVMAv5AQzIlbPdg");
	var mask_graphics_7 = new cjs.Graphics().p("A3ykdIE+uKIBeAhIAehVMAv5AQzIlcPdg");
	var mask_graphics_8 = new cjs.Graphics().p("A31kYIE+uKIBeAhIAehVMAv5AQzIlcPdg");
	var mask_graphics_9 = new cjs.Graphics().p("A34kTIE+uKIBeAhIAehVMAv5AQzIlcPdg");
	var mask_graphics_10 = new cjs.Graphics().p("A37kOIE+uKIBeAhIAehUMAv4AQyIlbPdg");
	var mask_graphics_11 = new cjs.Graphics().p("A3+kJIE+uJIBeAhIAehVMAv4AQzIlbPcg");
	var mask_graphics_12 = new cjs.Graphics().p("A4BkDIE9uKIBfAhIAehVMAv4AQzIlbPdg");
	var mask_graphics_13 = new cjs.Graphics().p("A4Ej+IE9uKIBfAhIAehVMAv4AQzIlbPdg");
	var mask_graphics_14 = new cjs.Graphics().p("A4Hj5IE9uKIBfAhIAdhVMAv5AQzIlbPdg");
	var mask_graphics_15 = new cjs.Graphics().p("A4Kj0IE9uKIBfAhIAdhVMAv5AQzIlbPdg");
	var mask_graphics_16 = new cjs.Graphics().p("A4NjvIE9uKIBeAhIAehUMAv5AQyIlcPdg");
	var mask_graphics_17 = new cjs.Graphics().p("A4RjpIE+uKIBeAhIAehVMAv5AQzIlcPcg");
	var mask_graphics_18 = new cjs.Graphics().p("A4UjkIE+uKIBeAhIAehVMAv5AQzIlcPdg");
	var mask_graphics_19 = new cjs.Graphics().p("A4XjfIE+uKIBeAhIAehVMAv4AQzIlbPdg");
	var mask_graphics_20 = new cjs.Graphics().p("A4ajaIE+uKIBeAhIAehVMAv4AQzIlbPdg");
	var mask_graphics_21 = new cjs.Graphics().p("A4djVIE+uKIBeAhIAehVMAv4AQzIlbPdg");
	var mask_graphics_22 = new cjs.Graphics().p("A4gjQIE9uKIBfAiIAehVMAv4AQyIlbPdg");
	var mask_graphics_23 = new cjs.Graphics().p("A4jjKIE9uKIBfAhIAdhVMAv5AQzIlbPdg");
	var mask_graphics_24 = new cjs.Graphics().p("A4mjFIE9uKIBfAhIAdhVMAv5AQzIlbPdg");
	var mask_graphics_25 = new cjs.Graphics().p("A4pjAIE9uKIBfAhIAdhVMAv5AQzIlbPdg");
	var mask_graphics_26 = new cjs.Graphics().p("A4si7IE9uKIBeAhIAehVMAv5AQzIlcPdg");
	var mask_graphics_27 = new cjs.Graphics().p("A4wi2IE+uKIBeAhIAehVMAv5AQzIlcPdg");
	var mask_graphics_28 = new cjs.Graphics().p("A4zixIE+uKIBeAiIAehVMAv5AQyIlcPdg");
	var mask_graphics_29 = new cjs.Graphics().p("A42irIE+uKIBeAhIAehVMAv4AQzIlbPdg");
	var mask_graphics_30 = new cjs.Graphics().p("A42irIE+uKIBeAhIAehVMAv4AQzIlbPdg");

	this.timeline.addTween(cjs.Tween.get(mask).to({graphics:mask_graphics_0,x:200.7,y:-128.1}).wait(1).to({graphics:mask_graphics_1,x:200.4,y:-127.6}).wait(1).to({graphics:mask_graphics_2,x:200.1,y:-127}).wait(1).to({graphics:mask_graphics_3,x:199.8,y:-126.5}).wait(1).to({graphics:mask_graphics_4,x:199.5,y:-126}).wait(1).to({graphics:mask_graphics_5,x:199.1,y:-125.5}).wait(1).to({graphics:mask_graphics_6,x:198.8,y:-125}).wait(1).to({graphics:mask_graphics_7,x:198.5,y:-124.5}).wait(1).to({graphics:mask_graphics_8,x:198.2,y:-123.9}).wait(1).to({graphics:mask_graphics_9,x:197.9,y:-123.4}).wait(1).to({graphics:mask_graphics_10,x:197.6,y:-122.9}).wait(1).to({graphics:mask_graphics_11,x:197.3,y:-122.4}).wait(1).to({graphics:mask_graphics_12,x:197,y:-121.9}).wait(1).to({graphics:mask_graphics_13,x:196.7,y:-121.3}).wait(1).to({graphics:mask_graphics_14,x:196.3,y:-120.8}).wait(1).to({graphics:mask_graphics_15,x:196,y:-120.3}).wait(1).to({graphics:mask_graphics_16,x:195.7,y:-119.8}).wait(1).to({graphics:mask_graphics_17,x:195.4,y:-119.3}).wait(1).to({graphics:mask_graphics_18,x:195.1,y:-118.8}).wait(1).to({graphics:mask_graphics_19,x:194.8,y:-118.2}).wait(1).to({graphics:mask_graphics_20,x:194.5,y:-117.7}).wait(1).to({graphics:mask_graphics_21,x:194.2,y:-117.2}).wait(1).to({graphics:mask_graphics_22,x:193.9,y:-116.7}).wait(1).to({graphics:mask_graphics_23,x:193.6,y:-116.2}).wait(1).to({graphics:mask_graphics_24,x:193.2,y:-115.7}).wait(1).to({graphics:mask_graphics_25,x:192.9,y:-115.1}).wait(1).to({graphics:mask_graphics_26,x:192.6,y:-114.6}).wait(1).to({graphics:mask_graphics_27,x:192.3,y:-114.1}).wait(1).to({graphics:mask_graphics_28,x:192,y:-113.6}).wait(1).to({graphics:mask_graphics_29,x:191.7,y:-113.1}).wait(1).to({graphics:mask_graphics_30,x:191.7,y:-113.1}).wait(10));

	// Слой 4
	this.instance_1 = new lib.make1_5();
	this.instance_1.setTransform(211.4,-83.6);

	this.instance_1.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(40));

	// Слой 6
	this.instance_2 = new lib.pencil4();
	this.instance_2.setTransform(373,-114.7);

	this.instance_3 = new lib.pencil3();
	this.instance_3.setTransform(315,-114.7);

	this.instance_4 = new lib.shadows6();
	this.instance_4.setTransform(-273.9,49.3);

	this.instance_5 = new lib.blesk4();
	this.instance_5.setTransform(355.5,156.4,0.841,0.841);

	this.instance_6 = new lib.podvodka1_2();
	this.instance_6.setTransform(403.1,35.4,0.637,0.637);

	this.instance_7 = new lib.podvodka1_1();
	this.instance_7.setTransform(373.4,53.8,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2}]}).wait(40));

	// Слой 2
	this.instance_8 = new lib.podlogka_img();
	this.instance_8.setTransform(-345.1,-225);

	this.instance_9 = new lib.podlogka_img();
	this.instance_9.setTransform(276.9,-225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_9},{t:this.instance_8}]}).wait(40));

	// бровь
	this.instance_10 = new lib.make1_9();
	this.instance_10.setTransform(156.5,-193);

	this.instance_11 = new lib.make1_8();
	this.instance_11.setTransform(45.5,-187.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_11},{t:this.instance_10}]}).wait(40));

	// Слой 3
	this.instance_12 = new lib.eye2();
	this.instance_12.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(40));

	// розовые тени
	this.instance_13 = new lib.make1_4();
	this.instance_13.setTransform(210,-84.5);

	this.instance_14 = new lib.make1_1();
	this.instance_14.setTransform(31,-28.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_14},{t:this.instance_13}]}).wait(40));

	// Слой 1
	this.instance_15 = new lib.face_img();
	this.instance_15.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(40));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation1_19 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 7
	this.instance = new lib.pencil2();
	this.instance.setTransform(-245.4,-111.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:30,x:146.5,y:-26.9},9).wait(1));

	// Слой 8 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("A3clBIE+uKIBeAhIAehVMAv4AQzIlbPdg");
	mask.setTransform(200.7,-128.1);

	// Слой 4
	this.instance_1 = new lib.make1_5();
	this.instance_1.setTransform(211.4,-83.6);

	this.instance_1.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(10));

	// Слой 6
	this.instance_2 = new lib.pencil4();
	this.instance_2.setTransform(373,-114.7);

	this.instance_3 = new lib.pencil3();
	this.instance_3.setTransform(315,-114.7);

	this.instance_4 = new lib.shadows6();
	this.instance_4.setTransform(-273.9,49.3);

	this.instance_5 = new lib.blesk4();
	this.instance_5.setTransform(355.5,156.4,0.841,0.841);

	this.instance_6 = new lib.podvodka1_2();
	this.instance_6.setTransform(403.1,35.4,0.637,0.637);

	this.instance_7 = new lib.podvodka1_1();
	this.instance_7.setTransform(373.4,53.8,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2}]}).wait(10));

	// Слой 2
	this.instance_8 = new lib.podlogka_img();
	this.instance_8.setTransform(-345.1,-225);

	this.instance_9 = new lib.podlogka_img();
	this.instance_9.setTransform(276.9,-225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_9},{t:this.instance_8}]}).wait(10));

	// бровь
	this.instance_10 = new lib.make1_9();
	this.instance_10.setTransform(156.5,-193);

	this.instance_11 = new lib.make1_8();
	this.instance_11.setTransform(45.5,-187.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_11},{t:this.instance_10}]}).wait(10));

	// Слой 3
	this.instance_12 = new lib.eye2();
	this.instance_12.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(10));

	// розовые тени
	this.instance_13 = new lib.make1_4();
	this.instance_13.setTransform(210,-84.5);

	this.instance_14 = new lib.make1_1();
	this.instance_14.setTransform(31,-28.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_14},{t:this.instance_13}]}).wait(10));

	// Слой 1
	this.instance_15 = new lib.face_img();
	this.instance_15.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation1_17 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_33 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(33).call(this.frame_33).wait(1));

	// Слой 9
	this.instance = new lib.pencil1();
	this.instance.setTransform(87,32.5,1,1,30);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:176.7,y:-50.5},5).to({x:165.7,y:-43.2},5).to({x:176.7,y:-50.5},3).to({x:179.7,y:-29.5},4).to({x:181.7,y:-19.7},3).to({x:132.7,y:-34.7},4).to({x:-13.3,y:-25.7,alpha:0.012},8).to({_off:true},1).wait(1));

	// Слой 8 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	var mask_graphics_0 = new cjs.Graphics().p("A1epRIGIttIBbApIAlhSMAuVAUsImsO8g");
	var mask_graphics_1 = new cjs.Graphics().p("A1epRIGIttIBbApIAlhSMAuVAUsImsO9g");
	var mask_graphics_2 = new cjs.Graphics().p("A1epRIGIttIBbApIAlhSMAuVAUsImsO9g");
	var mask_graphics_3 = new cjs.Graphics().p("A1epRIGIttIBbApIAlhSMAuVAUsImsO9g");
	var mask_graphics_4 = new cjs.Graphics().p("A1epRIGIttIBbApIAlhSMAuVAUsImsO9g");
	var mask_graphics_5 = new cjs.Graphics().p("A1epRIGIttIBbApIAlhSMAuVAUsImsO8g");
	var mask_graphics_6 = new cjs.Graphics().p("A1lpDIGEtuIBbAoIAkhSMAucAUfImoO/g");
	var mask_graphics_7 = new cjs.Graphics().p("A1so0IGAtwIBbAnIAkhSMAuhAUSImjPBg");
	var mask_graphics_8 = new cjs.Graphics().p("A1zomIF8tyIBcAoIAjhTMAunAUFImfPDg");
	var mask_graphics_9 = new cjs.Graphics().p("A16oYIF4tzIBcAnIAjhTMAutAT4ImcPFg");
	var mask_graphics_10 = new cjs.Graphics().p("A2BoJIF0t1IBdAmIAihTMAuyATsImXPGg");
	var mask_graphics_11 = new cjs.Graphics().p("A2Hn7IFwt3IBcAnIAjhTMAu3ATeImTPIg");
	var mask_graphics_12 = new cjs.Graphics().p("A2OntIFst4IBdAmIAihTMAu8ATRImOPJg");
	var mask_graphics_13 = new cjs.Graphics().p("A2VneIFot6IBdAlIAihTMAvCATEImLPLg");
	var mask_graphics_14 = new cjs.Graphics().p("A2cnQIFlt7IBdAlIAhhUMAvHAS3ImGPNg");
	var mask_graphics_15 = new cjs.Graphics().p("A2inCIFgt9IBdAlIAhhTMAvNASpImCPPg");
	var mask_graphics_16 = new cjs.Graphics().p("A2pmzIFdt/IBdAlIAhhUMAvRAScIl9PRg");
	var mask_graphics_17 = new cjs.Graphics().p("A2vmlIFYuAIBeAkIAghUMAvXASQIl6PRg");
	var mask_graphics_18 = new cjs.Graphics().p("A22mXIFVuBIBeAjIAghUMAvbASDIl1PTg");
	var mask_graphics_19 = new cjs.Graphics().p("A28mIIFRuDIBdAjIAghUMAvgAR1IlwPVg");
	var mask_graphics_20 = new cjs.Graphics().p("A3Dl6IFNuFIBeAjIAfhUMAvmARoIltPWg");
	var mask_graphics_21 = new cjs.Graphics().p("A3JlsIFJuGIBeAjIAfhVMAvqARbIloPYg");
	var mask_graphics_22 = new cjs.Graphics().p("A3PleIFFuHIBeAiIAfhVMAvvAROIlkPag");
	var mask_graphics_23 = new cjs.Graphics().p("A3WlPIFCuJIBeAiIAehVMAv0ARAIlgPbg");
	var mask_graphics_24 = new cjs.Graphics().p("A3clBIE+uKIBeAhIAehVMAv4AQzIlbPdg");
	var mask_graphics_25 = new cjs.Graphics().p("A3clBIE+uKIBeAhIAehVMAv4AQzIlbPdg");

	this.timeline.addTween(cjs.Tween.get(mask).to({graphics:mask_graphics_0,x:211.2,y:-151.3}).wait(1).to({graphics:mask_graphics_1,x:211.2,y:-151.3}).wait(1).to({graphics:mask_graphics_2,x:211.2,y:-151.3}).wait(1).to({graphics:mask_graphics_3,x:211.2,y:-151.3}).wait(1).to({graphics:mask_graphics_4,x:211.2,y:-151.3}).wait(1).to({graphics:mask_graphics_5,x:211.2,y:-151.3}).wait(1).to({graphics:mask_graphics_6,x:210.6,y:-150.1}).wait(1).to({graphics:mask_graphics_7,x:210.1,y:-148.9}).wait(1).to({graphics:mask_graphics_8,x:209.5,y:-147.6}).wait(1).to({graphics:mask_graphics_9,x:209,y:-146.4}).wait(1).to({graphics:mask_graphics_10,x:208.5,y:-145.2}).wait(1).to({graphics:mask_graphics_11,x:207.9,y:-144}).wait(1).to({graphics:mask_graphics_12,x:207.4,y:-142.8}).wait(1).to({graphics:mask_graphics_13,x:206.8,y:-141.5}).wait(1).to({graphics:mask_graphics_14,x:206.3,y:-140.3}).wait(1).to({graphics:mask_graphics_15,x:205.7,y:-139.1}).wait(1).to({graphics:mask_graphics_16,x:205.2,y:-137.9}).wait(1).to({graphics:mask_graphics_17,x:204.6,y:-136.7}).wait(1).to({graphics:mask_graphics_18,x:204.1,y:-135.4}).wait(1).to({graphics:mask_graphics_19,x:203.5,y:-134.2}).wait(1).to({graphics:mask_graphics_20,x:202.9,y:-133}).wait(1).to({graphics:mask_graphics_21,x:202.4,y:-131.7}).wait(1).to({graphics:mask_graphics_22,x:201.8,y:-130.5}).wait(1).to({graphics:mask_graphics_23,x:201.3,y:-129.3}).wait(1).to({graphics:mask_graphics_24,x:200.7,y:-128.1}).wait(1).to({graphics:mask_graphics_25,x:200.7,y:-128.1}).wait(9));

	// Слой 4
	this.instance_1 = new lib.make1_5();
	this.instance_1.setTransform(211.4,-83.6);

	this.instance_1.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(34));

	// Слой 7
	this.instance_2 = new lib.pencil2();
	this.instance_2.setTransform(-245.4,-111.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(34));

	// Слой 6
	this.instance_3 = new lib.pencil4();
	this.instance_3.setTransform(373,-114.7);

	this.instance_4 = new lib.pencil3();
	this.instance_4.setTransform(315,-114.7);

	this.instance_5 = new lib.shadows6();
	this.instance_5.setTransform(-273.9,49.3);

	this.instance_6 = new lib.blesk4();
	this.instance_6.setTransform(355.5,156.4,0.841,0.841);

	this.instance_7 = new lib.podvodka1_2();
	this.instance_7.setTransform(403.1,35.4,0.637,0.637);

	this.instance_8 = new lib.podvodka1_1();
	this.instance_8.setTransform(373.4,53.8,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3}]}).wait(34));

	// Слой 2
	this.instance_9 = new lib.podlogka_img();
	this.instance_9.setTransform(-345.1,-225);

	this.instance_10 = new lib.podlogka_img();
	this.instance_10.setTransform(276.9,-225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_10},{t:this.instance_9}]}).wait(34));

	// бровь
	this.instance_11 = new lib.make1_9();
	this.instance_11.setTransform(156.5,-193);

	this.instance_12 = new lib.make1_8();
	this.instance_12.setTransform(45.5,-187.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_12},{t:this.instance_11}]}).wait(34));

	// Слой 3
	this.instance_13 = new lib.eye2();
	this.instance_13.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(34));

	// розовые тени
	this.instance_14 = new lib.make1_4();
	this.instance_14.setTransform(210,-84.5);

	this.instance_15 = new lib.make1_1();
	this.instance_15.setTransform(31,-28.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_15},{t:this.instance_14}]}).wait(34));

	// Слой 1
	this.instance_16 = new lib.face_img();
	this.instance_16.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_16).wait(34));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation1_15 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 9
	this.instance = new lib.pencil1();
	this.instance.setTransform(-302.9,-111.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:30,x:87,y:32.5},9).wait(1));

	// Слой 7
	this.instance_1 = new lib.pencil2();
	this.instance_1.setTransform(-245.4,-111.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(10));

	// Слой 6
	this.instance_2 = new lib.pencil4();
	this.instance_2.setTransform(373,-114.7);

	this.instance_3 = new lib.pencil3();
	this.instance_3.setTransform(315,-114.7);

	this.instance_4 = new lib.shadows6();
	this.instance_4.setTransform(-273.9,49.3);

	this.instance_5 = new lib.blesk4();
	this.instance_5.setTransform(355.5,156.4,0.841,0.841);

	this.instance_6 = new lib.podvodka1_2();
	this.instance_6.setTransform(403.1,35.4,0.637,0.637);

	this.instance_7 = new lib.podvodka1_1();
	this.instance_7.setTransform(373.4,53.8,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2}]}).wait(10));

	// Слой 2
	this.instance_8 = new lib.podlogka_img();
	this.instance_8.setTransform(-345.1,-225);

	this.instance_9 = new lib.podlogka_img();
	this.instance_9.setTransform(276.9,-225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_9},{t:this.instance_8}]}).wait(10));

	// бровь
	this.instance_10 = new lib.make1_9();
	this.instance_10.setTransform(156.5,-193);

	this.instance_11 = new lib.make1_8();
	this.instance_11.setTransform(45.5,-187.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_11},{t:this.instance_10}]}).wait(10));

	// Слой 3
	this.instance_12 = new lib.eye2();
	this.instance_12.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(10));

	// розовые тени
	this.instance_13 = new lib.make1_4();
	this.instance_13.setTransform(210,-84.5);

	this.instance_14 = new lib.make1_1();
	this.instance_14.setTransform(31,-28.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_14},{t:this.instance_13}]}).wait(10));

	// Слой 1
	this.instance_15 = new lib.face_img();
	this.instance_15.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation1_13 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 4
	this.instance = new lib.make1_4();
	this.instance.setTransform(313.5,52.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:210,y:-84.5},9).wait(1));

	// Слой 7
	this.instance_1 = new lib.pencil2();
	this.instance_1.setTransform(-245.4,-111.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(10));

	// Слой 6
	this.instance_2 = new lib.pencil4();
	this.instance_2.setTransform(373,-114.7);

	this.instance_3 = new lib.pencil3();
	this.instance_3.setTransform(315,-114.7);

	this.instance_4 = new lib.shadows6();
	this.instance_4.setTransform(-273.9,49.3);

	this.instance_5 = new lib.blesk4();
	this.instance_5.setTransform(355.5,156.4,0.841,0.841);

	this.instance_6 = new lib.podvodka1_2();
	this.instance_6.setTransform(403.1,35.4,0.637,0.637);

	this.instance_7 = new lib.podvodka1_1();
	this.instance_7.setTransform(373.4,53.8,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2}]}).wait(10));

	// Слой 9
	this.instance_8 = new lib.pencil1();
	this.instance_8.setTransform(-302.9,-111.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(10));

	// Слой 2
	this.instance_9 = new lib.podlogka_img();
	this.instance_9.setTransform(-345.1,-225);

	this.instance_10 = new lib.podlogka_img();
	this.instance_10.setTransform(276.9,-225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_10},{t:this.instance_9}]}).wait(10));

	// бровь
	this.instance_11 = new lib.make1_9();
	this.instance_11.setTransform(156.5,-193);

	this.instance_12 = new lib.make1_8();
	this.instance_12.setTransform(45.5,-187.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_12},{t:this.instance_11}]}).wait(10));

	// Слой 3
	this.instance_13 = new lib.eye2();
	this.instance_13.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(10));

	// розовые тени
	this.instance_14 = new lib.make1_1();
	this.instance_14.setTransform(31,-28.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(10));

	// Слой 1
	this.instance_15 = new lib.face_img();
	this.instance_15.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation1_11 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_119 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(119).call(this.frame_119).wait(1));

	// Слой 8
	this.instance = new lib.kist2();
	this.instance.setTransform(117.5,121.5,0.529,0.529,-143.8);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:112.5},3).to({x:117.5},3).to({rotation:-44.5,x:-21.5,y:54.5},5).to({x:21.5,y:-0.5},12).to({x:77.5,y:80.5},12).to({x:135.5,y:-10.2},12).to({x:199.5,y:62.8},16).to({x:83.5,y:20.8},17).to({x:-32.5,y:77.8},18).to({x:83.5,y:21.8},12).to({x:281.3,y:123.4,alpha:0.012},8).to({_off:true},1).wait(1));

	// Слой 4
	this.instance_1 = new lib.shadows1();
	this.instance_1.setTransform(31,178,1.649,1.649);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(110).to({y:322,alpha:0.012},8).to({_off:true},1).wait(1));

	// Слой 7
	this.instance_2 = new lib.pencil2();
	this.instance_2.setTransform(-245.4,-111.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(120));

	// Слой 6
	this.instance_3 = new lib.make1_4();
	this.instance_3.setTransform(313.5,52.5);

	this.instance_4 = new lib.pencil4();
	this.instance_4.setTransform(373,-114.7);

	this.instance_5 = new lib.pencil3();
	this.instance_5.setTransform(315,-114.7);

	this.instance_6 = new lib.shadows6();
	this.instance_6.setTransform(-273.9,49.3);

	this.instance_7 = new lib.blesk4();
	this.instance_7.setTransform(355.5,156.4,0.841,0.841);

	this.instance_8 = new lib.podvodka1_2();
	this.instance_8.setTransform(403.1,35.4,0.637,0.637);

	this.instance_9 = new lib.podvodka1_1();
	this.instance_9.setTransform(373.4,53.8,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3}]}).wait(120));

	// Слой 9
	this.instance_10 = new lib.pencil1();
	this.instance_10.setTransform(-302.9,-111.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(120));

	// Слой 2
	this.instance_11 = new lib.podlogka_img();
	this.instance_11.setTransform(-345.1,-225);

	this.instance_12 = new lib.podlogka_img();
	this.instance_12.setTransform(276.9,-225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_12},{t:this.instance_11}]}).wait(120));

	// бровь
	this.instance_13 = new lib.make1_9();
	this.instance_13.setTransform(156.5,-193);

	this.instance_14 = new lib.make1_8();
	this.instance_14.setTransform(45.5,-187.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_14},{t:this.instance_13}]}).wait(120));

	// Слой 3
	this.instance_15 = new lib.eye2();
	this.instance_15.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(120));

	// Слой 10
	this.instance_16 = new lib.make1_1();
	this.instance_16.setTransform(31,-28.5);
	this.instance_16.alpha = 0.012;
	this.instance_16._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_16).wait(14).to({_off:false},0).to({alpha:1},96).wait(10));

	// Слой 1
	this.instance_17 = new lib.face_img();
	this.instance_17.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_17).wait(120));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-561.5,-300,1123,614.9), new cjs.Rectangle(-561.5,-300,1123,632.9), new cjs.Rectangle(-561.5,-300,1123,650.9), new cjs.Rectangle(-561.5,-300,1123,668.9), new cjs.Rectangle(-561.5,-300,1123,686.9), new cjs.Rectangle(-561.5,-300,1123,705), new cjs.Rectangle(-561.5,-300,1123,600)];


(lib.animation1_10 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 8
	this.instance = new lib.kist2();
	this.instance.setTransform(167.5,123.5,0.529,0.529,-143.8);
	this.instance.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:117.5,y:121.5,alpha:1},9).wait(1));

	// Слой 4
	this.instance_1 = new lib.shadows1();
	this.instance_1.setTransform(-273.9,161.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({scaleX:1.65,scaleY:1.65,x:31,y:178},9).wait(1));

	// Слой 7
	this.instance_2 = new lib.pencil2();
	this.instance_2.setTransform(-245.4,-111.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(10));

	// Слой 6
	this.instance_3 = new lib.make1_4();
	this.instance_3.setTransform(313.5,52.5);

	this.instance_4 = new lib.pencil4();
	this.instance_4.setTransform(373,-114.7);

	this.instance_5 = new lib.pencil3();
	this.instance_5.setTransform(315,-114.7);

	this.instance_6 = new lib.shadows6();
	this.instance_6.setTransform(-273.9,49.3);

	this.instance_7 = new lib.blesk4();
	this.instance_7.setTransform(355.5,156.4,0.841,0.841);

	this.instance_8 = new lib.podvodka1_2();
	this.instance_8.setTransform(403.1,35.4,0.637,0.637);

	this.instance_9 = new lib.podvodka1_1();
	this.instance_9.setTransform(373.4,53.8,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3}]}).wait(10));

	// Слой 9
	this.instance_10 = new lib.pencil1();
	this.instance_10.setTransform(-302.9,-111.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(10));

	// Слой 2
	this.instance_11 = new lib.podlogka_img();
	this.instance_11.setTransform(-345.1,-225);

	this.instance_12 = new lib.podlogka_img();
	this.instance_12.setTransform(276.9,-225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_12},{t:this.instance_11}]}).wait(10));

	// бровь
	this.instance_13 = new lib.make1_9();
	this.instance_13.setTransform(156.5,-193);

	this.instance_14 = new lib.make1_8();
	this.instance_14.setTransform(45.5,-187.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_14},{t:this.instance_13}]}).wait(10));

	// Слой 3
	this.instance_15 = new lib.eye2();
	this.instance_15.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(10));

	// Слой 1
	this.instance_16 = new lib.face_img();
	this.instance_16.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_16).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation1_8 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_54 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(54).call(this.frame_54).wait(1));

	// Слой 7
	this.instance = new lib.pencil2();
	this.instance.setTransform(139.5,-100.5,1.367,1.367,-30);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:198.5,y:-115.5},8).to({x:305.8,y:-36.5},10).to({x:218.8,y:-109.5},11).to({x:148.8,y:-103.8},13).to({x:-135.2,y:61.2},6).to({scaleX:1,scaleY:1,rotation:0,x:-245.4,y:-111.5},6).wait(1));

	// Слой 6
	this.instance_1 = new lib.make1_4();
	this.instance_1.setTransform(313.5,52.5);

	this.instance_2 = new lib.pencil4();
	this.instance_2.setTransform(373,-114.7);

	this.instance_3 = new lib.pencil3();
	this.instance_3.setTransform(315,-114.7);

	this.instance_4 = new lib.shadows1();
	this.instance_4.setTransform(-273.9,161.5);

	this.instance_5 = new lib.shadows6();
	this.instance_5.setTransform(-273.9,49.3);

	this.instance_6 = new lib.blesk4();
	this.instance_6.setTransform(355.5,156.4,0.841,0.841);

	this.instance_7 = new lib.podvodka1_2();
	this.instance_7.setTransform(403.1,35.4,0.637,0.637);

	this.instance_8 = new lib.podvodka1_1();
	this.instance_8.setTransform(373.4,53.8,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1}]}).wait(55));

	// Слой 9
	this.instance_9 = new lib.pencil1();
	this.instance_9.setTransform(-302.9,-111.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(55));

	// Слой 2
	this.instance_10 = new lib.podlogka_img();
	this.instance_10.setTransform(-345.1,-225);

	this.instance_11 = new lib.podlogka_img();
	this.instance_11.setTransform(276.9,-225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_11},{t:this.instance_10}]}).wait(55));

	// Слой 8
	this.instance_12 = new lib.make1_9();
	this.instance_12.setTransform(156.5,-193);
	this.instance_12.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_12).to({alpha:1},48).wait(7));

	// Слой 4
	this.instance_13 = new lib.make1_8();
	this.instance_13.setTransform(45.5,-187.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(55));

	// Слой 3
	this.instance_14 = new lib.eye3();
	this.instance_14.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(55));

	// Слой 1
	this.instance_15 = new lib.face_img();
	this.instance_15.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(55));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation1_6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 7
	this.instance = new lib.pencil2();
	this.instance.setTransform(-245.4,-111.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:1.37,scaleY:1.37,rotation:-30,x:139.5,y:-100.5},9).wait(1));

	// Слой 6
	this.instance_1 = new lib.make1_4();
	this.instance_1.setTransform(313.5,52.5);

	this.instance_2 = new lib.pencil4();
	this.instance_2.setTransform(373,-114.7);

	this.instance_3 = new lib.pencil3();
	this.instance_3.setTransform(315,-114.7);

	this.instance_4 = new lib.shadows1();
	this.instance_4.setTransform(-273.9,161.5);

	this.instance_5 = new lib.shadows6();
	this.instance_5.setTransform(-273.9,49.3);

	this.instance_6 = new lib.blesk4();
	this.instance_6.setTransform(355.5,156.4,0.841,0.841);

	this.instance_7 = new lib.podvodka1_2();
	this.instance_7.setTransform(403.1,35.4,0.637,0.637);

	this.instance_8 = new lib.podvodka1_1();
	this.instance_8.setTransform(373.4,53.8,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1}]}).wait(10));

	// Слой 8
	this.instance_9 = new lib.pencil1();
	this.instance_9.setTransform(-302.9,-111.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(10));

	// Слой 2
	this.instance_10 = new lib.podlogka_img();
	this.instance_10.setTransform(-345.1,-225);

	this.instance_11 = new lib.podlogka_img();
	this.instance_11.setTransform(276.9,-225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_11},{t:this.instance_10}]}).wait(10));

	// Слой 4
	this.instance_12 = new lib.make1_8();
	this.instance_12.setTransform(45.5,-187.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(10));

	// Слой 3
	this.instance_13 = new lib.eye3();
	this.instance_13.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(10));

	// Слой 1
	this.instance_14 = new lib.face_img();
	this.instance_14.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation1_4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_64 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(64).call(this.frame_64).wait(1));

	// Слой 7
	this.instance = new lib.pencil1();
	this.instance.setTransform(-55,24.4,1.459,1.459,-15);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:-92,y:-26.6},4).to({x:126,y:-82.6},19).to({x:277,y:-23.6},8).to({x:170,y:-93.6},8).to({x:-91,y:-40.6},18).to({scaleX:1,scaleY:1,rotation:0,x:-302.9,y:-111.5},7).wait(1));

	// Слой 4
	this.instance_1 = new lib.make1_8();
	this.instance_1.setTransform(45.5,-187.5);
	this.instance_1.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({alpha:1},57).wait(8));

	// Слой 6
	this.instance_2 = new lib.make1_4();
	this.instance_2.setTransform(313.5,52.5);

	this.instance_3 = new lib.pencil2();
	this.instance_3.setTransform(-245.4,-111.5);

	this.instance_4 = new lib.pencil4();
	this.instance_4.setTransform(373,-114.7);

	this.instance_5 = new lib.pencil3();
	this.instance_5.setTransform(315,-114.7);

	this.instance_6 = new lib.shadows1();
	this.instance_6.setTransform(-273.9,161.5);

	this.instance_7 = new lib.shadows6();
	this.instance_7.setTransform(-273.9,49.3);

	this.instance_8 = new lib.blesk4();
	this.instance_8.setTransform(355.5,156.4,0.841,0.841);

	this.instance_9 = new lib.podvodka1_2();
	this.instance_9.setTransform(403.1,35.4,0.637,0.637);

	this.instance_10 = new lib.podvodka1_1();
	this.instance_10.setTransform(373.4,53.8,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2}]}).wait(65));

	// Слой 2
	this.instance_11 = new lib.podlogka_img();
	this.instance_11.setTransform(-345.1,-225);

	this.instance_12 = new lib.podlogka_img();
	this.instance_12.setTransform(276.9,-225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_12},{t:this.instance_11}]}).wait(65));

	// Слой 3
	this.instance_13 = new lib.eye3();
	this.instance_13.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(65));

	// Слой 1
	this.instance_14 = new lib.face_img();
	this.instance_14.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(65));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation1_2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 7
	this.instance = new lib.pencil1();
	this.instance.setTransform(-302.9,-111.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:1.46,scaleY:1.46,rotation:-15,x:-55,y:24.4},9).wait(1));

	// Слой 6
	this.instance_1 = new lib.make1_4();
	this.instance_1.setTransform(313.5,52.5);

	this.instance_2 = new lib.pencil2();
	this.instance_2.setTransform(-245.4,-111.5);

	this.instance_3 = new lib.pencil4();
	this.instance_3.setTransform(373,-114.7);

	this.instance_4 = new lib.pencil3();
	this.instance_4.setTransform(315,-114.7);

	this.instance_5 = new lib.shadows1();
	this.instance_5.setTransform(-273.9,161.5);

	this.instance_6 = new lib.shadows6();
	this.instance_6.setTransform(-273.9,49.3);

	this.instance_7 = new lib.blesk4();
	this.instance_7.setTransform(355.5,156.4,0.841,0.841);

	this.instance_8 = new lib.podvodka1_2();
	this.instance_8.setTransform(403.1,35.4,0.637,0.637);

	this.instance_9 = new lib.podvodka1_1();
	this.instance_9.setTransform(373.4,53.8,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1}]}).wait(10));

	// Слой 2
	this.instance_10 = new lib.podlogka_img();
	this.instance_10.setTransform(-345.1,-225);

	this.instance_11 = new lib.podlogka_img();
	this.instance_11.setTransform(276.9,-225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_11},{t:this.instance_10}]}).wait(10));

	// Слой 3
	this.instance_12 = new lib.eye3();
	this.instance_12.setTransform(18,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(10));

	// Слой 1
	this.instance_13 = new lib.face_img();
	this.instance_13.setTransform(-561.5,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-561.5,-300,1123,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation_title_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// title
	this.instance = new lib.title_mc();
	this.instance.setTransform(-0.5,-0.5,1,1,0,0,0,-0.5,-0.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.instance_1 = new lib.bg_title_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-230,-90,460,180);
p.frameBounds = [rect];


(lib.animation_for_pointer_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.animation_for_pointer_2_mc();
	this.instance.setTransform(0,0,0.111,0.111);
	this.instance.alpha = 0.012;
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(4).to({_off:false},0).to({scaleX:0.22,scaleY:0.22,alpha:0.898},5).to({scaleX:0.89,scaleY:0.89,alpha:0.012},15).to({_off:true},1).wait(35));

	// animation
	this.instance_1 = new lib.animation_for_pointer_2_mc();
	this.instance_1.setTransform(0,0,0.111,0.111);
	this.instance_1.alpha = 0.012;
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(9).to({_off:false},0).to({scaleX:0.22,scaleY:0.22,alpha:0.898},5).to({scaleX:0.89,scaleY:0.89,alpha:0.012},15).to({_off:true},1).wait(30));

	// animation
	this.instance_2 = new lib.animation_for_pointer_2_mc();
	this.instance_2.setTransform(0,0,0.111,0.111);
	this.instance_2.alpha = 0.012;
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(14).to({_off:false},0).to({scaleX:0.22,scaleY:0.22,alpha:0.898},5).to({scaleX:0.89,scaleY:0.89,alpha:0.012},15).to({_off:true},1).wait(25));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = null;
p.frameBounds = [rect, rect, rect, rect, new cjs.Rectangle(-10,-10,20,20), new cjs.Rectangle(-11.9,-11.9,24,24), new cjs.Rectangle(-13.9,-13.9,28,28), new cjs.Rectangle(-15.9,-15.9,32,32), new cjs.Rectangle(-17.9,-17.9,36,36), new cjs.Rectangle(-20,-20,40,40), new cjs.Rectangle(-23.9,-23.9,48,48), new cjs.Rectangle(-27.9,-27.9,56,56), new cjs.Rectangle(-31.9,-31.9,64,64), new cjs.Rectangle(-35.9,-35.9,72,72), new cjs.Rectangle(-39.9,-39.9,80,80), new cjs.Rectangle(-43.9,-43.9,88,88), new cjs.Rectangle(-47.9,-47.9,96,96), new cjs.Rectangle(-51.9,-51.9,104,104), new cjs.Rectangle(-55.9,-55.9,112,112), new cjs.Rectangle(-59.9,-59.9,120,120), new cjs.Rectangle(-63.9,-63.9,128,128), new cjs.Rectangle(-67.9,-67.9,136,136), new cjs.Rectangle(-71.9,-71.9,144,144), new cjs.Rectangle(-75.9,-75.9,152,152), new cjs.Rectangle(-80,-80,160,160), new cjs.Rectangle(-63.9,-63.9,128,128), new cjs.Rectangle(-67.9,-67.9,136,136), new cjs.Rectangle(-71.9,-71.9,144,144), new cjs.Rectangle(-75.9,-75.9,152,152), new cjs.Rectangle(-80,-80,160,160), new cjs.Rectangle(-63.9,-63.9,128,128), new cjs.Rectangle(-67.9,-67.9,136,136), new cjs.Rectangle(-71.9,-71.9,144,144), new cjs.Rectangle(-75.9,-75.9,152,152), new cjs.Rectangle(-80,-80,160,160), rect=null, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation_for_pointer_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.animation_for_pointer_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = null;
p.frameBounds = [rect];


(lib.curtain_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{mid:22,end:59});

	// timeline functions:
	this.frame_59 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(59).call(this.frame_59).wait(1));

	// logo
	this.instance = new lib.curtain_4_mc();
	this.instance.setTransform(600.1,300.1,0.5,0.5,0,0,0,0.1,0.1);
	this.instance.alpha = 0.012;
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(9).to({_off:false},0).to({regX:0,regY:0,scaleX:1,scaleY:1,x:600,y:300,alpha:1},10).wait(9).to({scaleX:0.5,scaleY:0.5,alpha:0.012},11).to({_off:true},1).wait(20));

	// curtain_1
	this.instance_1 = new lib.curtain_1_mc();
	this.instance_1.setTransform(-1000,0);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1).to({x:0},18).wait(9).to({x:-1000},30).wait(2));

	// curtain_2
	this.instance_2 = new lib.curtain_2_mc();
	this.instance_2.setTransform(1000,0);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1).to({x:0},18).wait(9).to({x:1000},30).wait(2));

	// bg
	this.instance_3 = new lib.curtain_3_mc();
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(19).to({_off:false},0).wait(9).to({_off:true},1).wait(31));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-1000,0,3200,600);
p.frameBounds = [rect, rect, new cjs.Rectangle(-944.4,0,3088.9,600), new cjs.Rectangle(-888.9,0,2977.8,600), new cjs.Rectangle(-833.3,0,2866.7,600), new cjs.Rectangle(-777.7,0,2755.5,600), new cjs.Rectangle(-722.2,0,2644.4,600), new cjs.Rectangle(-666.6,0,2533.3,600), new cjs.Rectangle(-611.1,0,2422.2,600), new cjs.Rectangle(-555.5,0,2311.1,600), new cjs.Rectangle(-500,0,2200,600), new cjs.Rectangle(-444.4,0,2088.9,600), new cjs.Rectangle(-388.9,0,1977.8,600), new cjs.Rectangle(-333.3,0,1866.7,600), new cjs.Rectangle(-277.7,0,1755.5,600), new cjs.Rectangle(-222.2,0,1644.5,600), new cjs.Rectangle(-166.6,0,1533.3,600), new cjs.Rectangle(-111.1,0,1422.2,600), new cjs.Rectangle(-55.5,0,1311.1,600), rect=new cjs.Rectangle(0,0,1200,600), rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-33.3,0,1266.7,600), new cjs.Rectangle(-66.6,0,1333.3,600), new cjs.Rectangle(-100,0,1400,600), new cjs.Rectangle(-133.3,0,1466.7,600), new cjs.Rectangle(-166.6,0,1533.3,600), new cjs.Rectangle(-200,0,1600,600), new cjs.Rectangle(-233.3,0,1666.7,600), new cjs.Rectangle(-266.6,0,1733.3,600), new cjs.Rectangle(-300,0,1800,600), new cjs.Rectangle(-333.3,0,1866.7,600), new cjs.Rectangle(-366.6,0,1933.3,600), new cjs.Rectangle(-400,0,2000,600), new cjs.Rectangle(-433.3,0,2066.7,600), new cjs.Rectangle(-466.6,0,2133.3,600), new cjs.Rectangle(-500,0,2200,600), new cjs.Rectangle(-533.3,0,2266.7,600), new cjs.Rectangle(-566.6,0,2333.3,600), new cjs.Rectangle(-600,0,2400,600), new cjs.Rectangle(-633.3,0,2466.7,600), new cjs.Rectangle(-666.6,0,2533.3,600), new cjs.Rectangle(-700,0,2600,600), new cjs.Rectangle(-733.3,0,2666.7,600), new cjs.Rectangle(-766.6,0,2733.3,600), new cjs.Rectangle(-800,0,2800,600), new cjs.Rectangle(-833.3,0,2866.7,600), new cjs.Rectangle(-866.6,0,2933.3,600), new cjs.Rectangle(-900,0,3000,600), new cjs.Rectangle(-933.3,0,3066.7,600), new cjs.Rectangle(-966.6,0,3133.3,600), rect=new cjs.Rectangle(-1000,0,3200,600), rect];


(lib.copyright_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// animation
	this.instance = new lib.copyright_3_mc();
	this.instance.setTransform(200,200,0.6,0.6);
	this.instance.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:1,scaleY:1,x:0,y:0,alpha:1},9,cjs.Ease.get(-1)).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(50,110,300,180);
p.frameBounds = [rect, new cjs.Rectangle(46.3,106.8,302.5,181.5), new cjs.Rectangle(35.2,97.1,309.9,186), new cjs.Rectangle(16.7,81.1,322.2,193.4), new cjs.Rectangle(-9.3,58.6,339.5,203.7), new cjs.Rectangle(-42.6,29.7,361.7,217.1), new cjs.Rectangle(-83.3,-5.5,388.9,233.4), new cjs.Rectangle(-131.4,-47.2,421,252.6), new cjs.Rectangle(-187,-95.4,458,274.8), new cjs.Rectangle(-250,-150,500,300)];


(lib.radio_button_1_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// check
	this.check_mc = new lib.radio_button_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.check_mc).wait(1));

	// text
	this.instance = new lib.title_filter_3_mc();
	this.instance.setTransform(15.5,-20,1,1,0,0,0,0.5,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("A3aDHIAAmNMAu1AAAIAAGNg");
	this.shape.setTransform(130,0);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,300,40);
p.frameBounds = [rect];


(lib.radio_button_1_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// check
	this.check_mc = new lib.radio_button_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.check_mc).wait(1));

	// text
	this.instance = new lib.title_filter_2_mc();
	this.instance.setTransform(15.5,-20,1,1,0,0,0,0.5,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("A3aDHIAAmNMAu1AAAIAAGNg");
	this.shape.setTransform(130,0);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,300,40.5);
p.frameBounds = [rect];


(lib.radio_button_1_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// check
	this.check_mc = new lib.radio_button_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.check_mc).wait(1));

	// text
	this.instance = new lib.title_filter_1_mc();
	this.instance.setTransform(15.5,-20,1,1,0,0,0,0.5,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("A3aDHIAAmNMAu1AAAIAAGNg");
	this.shape.setTransform(130,0);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,300,40);
p.frameBounds = [rect];


(lib.radio_button_1_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// check
	this.check_mc = new lib.radio_button_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.check_mc).wait(1));

	// text
	this.instance = new lib.title_filter_0_mc();
	this.instance.setTransform(15.5,-20,1,1,0,0,0,0.5,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("A3aDHIAAmNMAu1AAAIAAGNg");
	this.shape.setTransform(130,0);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,300,40);
p.frameBounds = [rect];


(lib.output_numbers_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// chars
	this.char_2 = new lib.output_numbers_3_mc();
	this.char_2.setTransform(26,0);

	this.char_1 = new lib.output_numbers_3_mc();

	this.char_0 = new lib.output_numbers_3_mc();
	this.char_0.setTransform(-26,0);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.char_0},{t:this.char_1},{t:this.char_2}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-46,-20,92,40);
p.frameBounds = [rect];


(lib.output_numbers_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		* @author edapskov
		* @copyright 2017 edapskov v 3.0
		*/
		createjs.EventDispatcher.initialize(this);
		/*
		
		*/
		this.gotoAndStop(0);
		this.chars_mc.gotoAndStop(0);
		/*
		
		*/
		var _INTERVAL = 100;
		/*
		
		*/
		var _that = this;
		var _value_num = 0;
		var _value_str = "0";
		var _startValue_num = 0;
		var _finalValue_num = 0;
		var _duration_num = 0;
		var _partValue_num = 0;
		var _maxChars_num = Number(this.chars_mc.numChildren);
		var _idInterval;
		/*
		
		*/
		_updateValueFunc();
		/*
		
		*/
		this.setValueFunc = function(value_num)
		{
			/*
			
			*/
			if(value_num === undefined)
			{
				value_num = 0;
			}
			else
			{
				value_num = Number(value_num);
			}
			/*
			
			*/
			_value_num = value_num;
			/*
			
			*/
			_updateValueFunc();
		}
		/*
		
		*/
		this.setAnimatedValueFunc = function(startValue_num, finalValue_num, duration_num, delay_num)
		{
			/*
			
			*/
			if(startValue_num === undefined)
			{
				startValue_num = 0;
			}
			else
			{
				startValue_num = Number(startValue_num);
			}
			/*
			
			*/
			if(finalValue_num === undefined)
			{
				finalValue_num = 0;
			}
			else
			{
				finalValue_num = Number(finalValue_num);
			}
			/*
			
			*/
			if(duration_num === undefined)
			{
				duration_num = 1;
			}
			else
			{
				duration_num = Number(duration_num);
			}
			/*
			
			*/
			if(delay_num === undefined)
			{
				delay_num = 0;
			}
			else
			{
				delay_num = Number(delay_num);
			}
			/*
			
			*/
			_value_num = startValue_num;
			_startValue_num = startValue_num;
			_finalValue_num = finalValue_num;
			_duration_num = duration_num;
			/*
			
			*/
			if(delay_num > 0)
			{
				setTimeout(_onStartIntervalFunc, delay_num * 1000);
			}
			else
			{
				_onStartIntervalFunc();
			}
		}
		/*
		
		*/
		function _onStartIntervalFunc()
		{
			var tick_num = (_duration_num * 1000) / _INTERVAL;
			_partValue_num = Math.ceil((_finalValue_num - _startValue_num) / tick_num);
			_idInterval = setInterval(_onTickIntervalFunc, _INTERVAL);
		}
		/*
		
		*/
		function _onTickIntervalFunc()
		{
			/*
			
			*/
			_value_num += _partValue_num;
			/*
			
			*/
			if(_value_num > _finalValue_num)
			{
				/*
				
				*/
				_value_num = _finalValue_num;
				/*
				
				*/
				clearInterval(_idInterval);
				/*
				
				*/
				var user_event = new createjs.Event("completed_animation");
				user_event.numberValue = _value_num;
				_that.dispatchEvent(user_event);
			}
			/*
			
			*/
			_updateValueFunc();
		}
		/*
		
		*/
		function _updateValueFunc()
		{
			/*
			
			*/
			_value_str = _value_num.toString();
			_value_str = String(_value_str).trim();
			/*
			
			*/
			if(_value_str.length > _maxChars_num)
			{
				_value_str = _value_str.substr(0, _maxChars_num);
			}
			/*
			
			*/
			var i = _maxChars_num - 1;
			var j = _value_str.length - 1;
			var char_mc;
			while(i >= 0)
			{
				/*
				
				*/
				if(_that.chars_mc["char_" + i])
				{
					/*
					
					*/
					char_mc = _that.chars_mc["char_" + i];
					char_mc.name = "char_" + i;
					/*
					
					*/
					if(j >= 0)
					{
						char_mc.visible = true;
						char_mc.gotoAndStop(parseInt(_value_str.charAt(j)));
					}
					else
					{
						char_mc.visible = false;
						char_mc.gotoAndStop(0);
					}
				}
				/*
				
				*/
				i--;
				j--;
			}
		}
		/*
		
		*/
		function _getNumberValueFunc()
		{
			/*
			
			*/
			var result_num = parseInt(_value_str);
			/*
			
			*/
			if(isNaN(result_num))
			{
				result_num = 0;
			}
			/*
			
			*/
			return result_num;
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// text
	this.chars_mc = new lib.output_numbers_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.chars_mc).wait(1));

	// bg
	this.instance = new lib.indicator_part_5_mc();
	this.instance.setTransform(60,0,0.899,0.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-46,-20,124,40);
p.frameBounds = [rect];


(lib.gravity_explosion_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// container
	this.example_mc = new lib.ParticleGravityExplosionMC();

	this.timeline.addTween(cjs.Tween.get(this.example_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-18,-18,36,36);
p.frameBounds = [rect];


(lib.TrackMove = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_29 = function() {
		this.parent.removeChild(this);
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(29).call(this.frame_29).wait(1));

	// animation
	this.instance = new lib.track_move_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:0.5,scaleY:0.5},29).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-50,100,100);
p.frameBounds = [rect, new cjs.Rectangle(-49.1,-49.1,98.3,98.3), new cjs.Rectangle(-48.2,-48.2,96.6,96.6), new cjs.Rectangle(-47.4,-47.4,94.9,94.9), new cjs.Rectangle(-46.5,-46.5,93.1,93.1), new cjs.Rectangle(-45.6,-45.6,91.4,91.4), new cjs.Rectangle(-44.8,-44.8,89.7,89.7), new cjs.Rectangle(-43.9,-43.9,88,88), new cjs.Rectangle(-43.1,-43.1,86.2,86.2), new cjs.Rectangle(-42.2,-42.2,84.5,84.5), new cjs.Rectangle(-41.3,-41.3,82.8,82.8), new cjs.Rectangle(-40.5,-40.5,81.1,81.1), new cjs.Rectangle(-39.6,-39.6,79.3,79.3), new cjs.Rectangle(-38.7,-38.7,77.6,77.6), new cjs.Rectangle(-37.9,-37.9,75.9,75.9), new cjs.Rectangle(-37,-37,74.2,74.2), new cjs.Rectangle(-36.2,-36.2,72.4,72.4), new cjs.Rectangle(-35.3,-35.3,70.7,70.7), new cjs.Rectangle(-34.4,-34.4,69,69), new cjs.Rectangle(-33.6,-33.6,67.3,67.3), new cjs.Rectangle(-32.7,-32.7,65.5,65.5), new cjs.Rectangle(-31.8,-31.8,63.8,63.8), new cjs.Rectangle(-31,-31,62.1,62.1), new cjs.Rectangle(-30.1,-30.1,60.4,60.4), new cjs.Rectangle(-29.3,-29.3,58.6,58.6), new cjs.Rectangle(-28.4,-28.4,56.9,56.9), new cjs.Rectangle(-27.5,-27.5,55.2,55.2), new cjs.Rectangle(-26.7,-26.7,53.5,53.5), new cjs.Rectangle(-25.8,-25.8,51.7,51.7), new cjs.Rectangle(-25,-25,50,50)];


(lib.sound_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.sound_4_mc();
	this.instance.setTransform(7,0,0.4,0.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// graph
	this.instance_1 = new lib.sound_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.sound_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.sound_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(29).to({rotation:-10},5).to({rotation:10},10).to({rotation:0},5).wait(51));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-62,-62,124.1,124.1), new cjs.Rectangle(-64,-64,128.1,128.1), new cjs.Rectangle(-65.9,-65.9,131.9,131.9), new cjs.Rectangle(-67.7,-67.7,135.5,135.5), new cjs.Rectangle(-69.5,-69.5,139,139), new cjs.Rectangle(-67.7,-67.7,135.5,135.5), new cjs.Rectangle(-65.9,-65.9,131.9,131.9), new cjs.Rectangle(-64,-64,128.1,128.1), new cjs.Rectangle(-62,-62,124.1,124.1), new cjs.Rectangle(-59.9,-59.9,120,120), new cjs.Rectangle(-62,-62,124.1,124.1), new cjs.Rectangle(-64,-64,128.1,128.1), new cjs.Rectangle(-65.9,-65.9,131.9,131.9), new cjs.Rectangle(-67.7,-67.7,135.5,135.5), new cjs.Rectangle(-69.5,-69.5,139,139), new cjs.Rectangle(-67.7,-67.7,135.5,135.5), new cjs.Rectangle(-65.9,-65.9,131.9,131.9), new cjs.Rectangle(-64,-64,128.1,128.1), new cjs.Rectangle(-62,-62,124.1,124.1), rect=new cjs.Rectangle(-60,-60,120,120), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.sound_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.sound_3_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(29).to({rotation:-10},5).to({rotation:10},10).to({rotation:0},5).wait(51));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-62,-62,124.1,124.1), new cjs.Rectangle(-64,-64,128.1,128.1), new cjs.Rectangle(-65.9,-65.9,131.9,131.9), new cjs.Rectangle(-67.7,-67.7,135.5,135.5), new cjs.Rectangle(-69.5,-69.5,139,139), new cjs.Rectangle(-67.7,-67.7,135.5,135.5), new cjs.Rectangle(-65.9,-65.9,131.9,131.9), new cjs.Rectangle(-64,-64,128.1,128.1), new cjs.Rectangle(-62,-62,124.1,124.1), new cjs.Rectangle(-59.9,-59.9,120,120), new cjs.Rectangle(-62,-62,124.1,124.1), new cjs.Rectangle(-64,-64,128.1,128.1), new cjs.Rectangle(-65.9,-65.9,131.9,131.9), new cjs.Rectangle(-67.7,-67.7,135.5,135.5), new cjs.Rectangle(-69.5,-69.5,139,139), new cjs.Rectangle(-67.7,-67.7,135.5,135.5), new cjs.Rectangle(-65.9,-65.9,131.9,131.9), new cjs.Rectangle(-64,-64,128.1,128.1), new cjs.Rectangle(-62,-62,124.1,124.1), rect=new cjs.Rectangle(-60,-60,120,120), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.remove_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.remove_1_mc();
	this.instance.setTransform(0,0,1.167,1.167);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:1.33,scaleY:1.33},0).wait(1).to({scaleX:1.17,scaleY:1.17},0).wait(1).to({scaleX:1.33,scaleY:1.33},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-35,-35,70,70);
p.frameBounds = [rect, new cjs.Rectangle(-40,-40,80,80), new cjs.Rectangle(-35,-35,70,70), new cjs.Rectangle(-40,-40,80,80)];


(lib.play_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// icon
	this.instance = new lib.play_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(59).to({x:5},5).to({x:-5},10).to({x:0},5).wait(1));

	// bg
	this.instance_1 = new lib.bg_large_buttons_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(59).to({scaleX:1.05,scaleY:1.05},5).to({scaleX:1,scaleY:1},10).wait(6));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95,-95,190,190);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-96,-96,192,192), new cjs.Rectangle(-96.9,-96.9,194,194), new cjs.Rectangle(-97.9,-97.9,196,196), new cjs.Rectangle(-98.9,-98.9,198,198), new cjs.Rectangle(-100,-100,200,200), new cjs.Rectangle(-99.4,-99.4,199,199), new cjs.Rectangle(-98.9,-98.9,198,198), new cjs.Rectangle(-98.4,-98.4,197,197), new cjs.Rectangle(-97.9,-97.9,196,196), new cjs.Rectangle(-97.4,-97.4,195,195), new cjs.Rectangle(-96.9,-96.9,194,194), new cjs.Rectangle(-97,-96.4,193.6,193), new cjs.Rectangle(-98,-95.9,194.1,192), new cjs.Rectangle(-99,-95.4,194.6,191), new cjs.Rectangle(-100,-95,195,190), new cjs.Rectangle(-99,-95,194,190), new cjs.Rectangle(-98,-95,193,190), new cjs.Rectangle(-97,-95,192,190), new cjs.Rectangle(-96,-95,191,190), new cjs.Rectangle(-95,-95,190,190)];


(lib.photo_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// icon
	this.instance = new lib.photo_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.instance_1 = new lib.bg_large_buttons_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95,-95,190,190);
p.frameBounds = [rect];


(lib.next_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// icon
	this.instance = new lib.next_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(29).to({scaleX:1.05,scaleY:1.05},5).to({scaleX:1,scaleY:1},10).wait(6));

	// bg
	this.instance_1 = new lib.bg_large_buttons_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(34).to({scaleX:1.05,scaleY:1.05},5).to({scaleX:1,scaleY:1},10).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95,-95,190,190);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-96,-96,192,192), new cjs.Rectangle(-96.9,-96.9,194,194), new cjs.Rectangle(-97.9,-97.9,196,196), new cjs.Rectangle(-98.9,-98.9,198,198), new cjs.Rectangle(-100,-100,200,200), new cjs.Rectangle(-99.4,-99.4,199,199), new cjs.Rectangle(-98.9,-98.9,198,198), new cjs.Rectangle(-98.4,-98.4,197,197), new cjs.Rectangle(-98.9,-98.9,198,198), new cjs.Rectangle(-100,-100,200,200), new cjs.Rectangle(-99.4,-99.4,199,199), new cjs.Rectangle(-98.9,-98.9,198,198), new cjs.Rectangle(-98.4,-98.4,197,197), new cjs.Rectangle(-97.9,-97.9,196,196), new cjs.Rectangle(-97.4,-97.4,195,195), new cjs.Rectangle(-96.9,-96.9,194,194), new cjs.Rectangle(-96.4,-96.4,193,193), new cjs.Rectangle(-95.9,-95.9,192,192), new cjs.Rectangle(-95.4,-95.4,191,191), new cjs.Rectangle(-95,-95,190,190)];


(lib.more_games_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.more_games_7_mc();
	this.instance.setTransform(97.9,45,2.363,2.363,0,0,0,3.5,3.9);

	this.instance_1 = new lib.more_games_7_mc();
	this.instance_1.setTransform(127.2,56.6,1.553,1.553,0,0,0,3.5,3.9);

	this.instance_2 = new lib.more_games_7_mc();
	this.instance_2.setTransform(117.9,50.5,2.363,2.363,0,0,0,3.5,3.9);

	this.instance_3 = new lib.more_games_7_mc();
	this.instance_3.setTransform(26.9,80,2.363,2.363,0,0,0,3.5,3.9);

	this.instance_4 = new lib.more_games_7_mc();
	this.instance_4.setTransform(56.4,108.1,2.363,2.363,0,0,0,3.5,3.9);

	this.instance_5 = new lib.more_games_7_mc();
	this.instance_5.setTransform(71.4,113.1,2.363,2.363,0,0,0,3.5,3.9);

	this.instance_6 = new lib.more_games_11_mc();
	this.instance_6.setTransform(94.6,90.6,0.964,0.964,-15,0,0,22.1,10);

	this.instance_7 = new lib.more_games_13_mc();
	this.instance_7.setTransform(16,64.1,0.987,0.987,60,0,0,11.8,12);

	this.instance_8 = new lib.more_games_13_mc();
	this.instance_8.setTransform(64,100.6,1.051,1.051,0,0,0,11.9,11.9);

	this.instance_9 = new lib.more_games_12_img();
	this.instance_9.setTransform(10.7,37.7);

	this.instance_10 = new lib.more_games_14_mc();
	this.instance_10.setTransform(82,109.1,0.929,0.929,180,0,0,8.3,13.3);

	this.instance_11 = new lib.more_games_9_mc();
	this.instance_11.setTransform(79.8,80.3,1,1,0,0,0,41.1,30);

	this.instance_12 = new lib.more_games_15_mc();
	this.instance_12.setTransform(81.5,45.2,2.743,2.743,0,0,0,3.8,3.8);

	this.instance_13 = new lib.more_games_14_mc();
	this.instance_13.setTransform(53.4,48.6,1.196,1.196,150,0,0,8.3,13.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	// Слой 3
	this.instance_14 = new lib.more_games_11_img();
	this.instance_14.setTransform(95,33.3,0.897,0.897,-30);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(1));

	// Слой 2
	this.instance_15 = new lib.more_games_4_img();
	this.instance_15.setTransform(26.4,5.4,0.339,0.339,-15);

	this.instance_16 = new lib.more_games_5_img();
	this.instance_16.setTransform(98.4,5.1,0.239,0.239,30);

	this.instance_17 = new lib.more_games_2_img();
	this.instance_17.setTransform(107,0,0.529,0.529,15);

	this.instance_18 = new lib.more_games_3_img();
	this.instance_18.setTransform(44.2,4.7,0.316,0.316);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_18},{t:this.instance_17},{t:this.instance_16},{t:this.instance_15}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,150.7,122.4);
p.frameBounds = [rect];


(lib.more_games_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.more_games_12_mc();
	this.instance.setTransform(-4.8,-46.8,0.322,0.322,0,0,0,25,25);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(41).to({_off:false},0).to({regX:24.9,regY:24.9,scaleX:0.91,scaleY:0.91,y:-46.9},3).to({regX:25,regY:25,scaleX:0.32,scaleY:0.32,y:-46.8},4).to({_off:true},1).wait(17).to({_off:false},0).to({regX:24.9,regY:24.9,scaleX:0.91,scaleY:0.91,y:-46.9},3).to({regX:25,regY:25,scaleX:0.32,scaleY:0.32,y:-46.8},4).to({_off:true},1).wait(32));

	// animation
	this.instance_1 = new lib.more_games_12_mc();
	this.instance_1.setTransform(-4.8,25.2,0.322,0.322,0,0,0,25,25);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(36).to({_off:false},0).to({regX:24.9,regY:24.9,scaleX:0.91,scaleY:0.91,y:25.1},3).to({regX:25,regY:25,scaleX:0.32,scaleY:0.32,y:25.2},4).to({_off:true},1).wait(17).to({_off:false},0).to({regX:24.9,regY:24.9,scaleX:0.91,scaleY:0.91,y:25.1},3).to({regX:25,regY:25,scaleX:0.32,scaleY:0.32,y:25.2},4).to({_off:true},1).wait(37));

	// animation
	this.instance_2 = new lib.more_games_12_mc();
	this.instance_2.setTransform(-45.1,-28.6,0.418,0.418,0,0,0,25,25);
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(32).to({_off:false},0).to({regX:24.9,scaleX:1.18,scaleY:1.18},3).to({regX:25,scaleX:0.42,scaleY:0.42},4).to({_off:true},1).wait(17).to({_off:false},0).to({regX:24.9,scaleX:1.18,scaleY:1.18},3).to({regX:25,scaleX:0.42,scaleY:0.42},4).to({_off:true},1).wait(41));

	// animation
	this.instance_3 = new lib.more_games_12_mc();
	this.instance_3.setTransform(17.9,11.3,0.418,0.418,0,0,0,25,25);
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(25).to({_off:false},0).to({regX:24.9,scaleX:1.18,scaleY:1.18},3).to({regX:25,scaleX:0.42,scaleY:0.42},4).to({_off:true},1).wait(17).to({_off:false},0).to({regX:24.9,scaleX:1.18,scaleY:1.18},3).to({regX:25,scaleX:0.42,scaleY:0.42},4).to({_off:true},1).wait(48));

	// animation
	this.instance_4 = new lib.more_games_8_mc();
	this.instance_4.setTransform(38.3,-2.7,1,1,-105,0,0,24.9,33.9);
	this.instance_4._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(19).to({_off:false},0).to({rotation:0,x:62.7,y:23.2},11,cjs.Ease.get(1)).wait(54).to({scaleX:0.69,scaleY:0.69,rotation:-105,x:34.8,y:7.2},12,cjs.Ease.get(-1)).to({_off:true},2).wait(8));

	// animation
	this.instance_5 = new lib.more_games_5_mc();
	this.instance_5.setTransform(0.2,-6.5,1.074,0.924,0,0,0,67.1,57.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(9).to({regX:67.2,scaleX:0.96,scaleY:0.83,y:-5},4,cjs.Ease.get(-1)).to({scaleX:1,scaleY:0.57,y:-25.8},2).to({regX:67.1,scaleX:1.07,scaleY:0.07,y:-58.5},4).to({_off:true},1).wait(72).to({_off:false},0).to({scaleY:0.92,y:-6.5},7).to({y:-4.5},2).to({y:-6.5},2).wait(3));

	// animation
	this.instance_6 = new lib.more_games_3_mc();
	this.instance_6.setTransform(0.3,21.9,1.074,1.074,0,0,0,67.2,47.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(9).to({scaleX:0.96,scaleY:0.96,x:0.2,y:20.3},4,cjs.Ease.get(-1)).to({scaleX:1.07,scaleY:1.07,x:0.3,y:21.9},4,cjs.Ease.get(1)).wait(82).to({y:23.9},2).to({y:21.9},2).wait(3));

	// animation
	this.instance_7 = new lib.more_games_4_mc();
	this.instance_7.setTransform(3,2.2,0.815,0.685,0,0,0,75.3,61.2);
	this.instance_7._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(13).to({_off:false},0).to({scaleX:1,scaleY:0.84,x:3.5,y:-3.3},6).to({scaleY:1.09,y:-18.8},6,cjs.Ease.get(1)).to({scaleY:1,y:-13.3},2).wait(58).to({scaleY:0.88,y:-5.7},6).to({regX:75.4,scaleX:0.91,scaleY:0.79,y:1.4},7).to({_off:true},1).wait(7));

	// animation
	this.instance_8 = new lib.more_games_2_mc();
	this.instance_8.setTransform(0.3,6.9,1.074,1.074,0,0,0,67.2,61.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(9).to({scaleX:0.96,scaleY:0.96,x:0.2},4,cjs.Ease.get(-1)).to({scaleX:1.07,scaleY:1.07,x:0.3},4,cjs.Ease.get(1)).wait(82).to({y:8.9},2).to({y:6.9},2).wait(3));

	// animation
	this.instance_9 = new lib.more_games_6_mc();
	this.instance_9.setTransform(0.2,-61.5,1.074,0.039,0,180,0,67.1,57.5);
	this.instance_9._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(20).to({_off:false},0).to({regY:57.1,scaleY:0.29,y:-72.8},5).wait(60).to({regY:57.5,scaleY:0.04,y:-61.5},6,cjs.Ease.get(-1)).to({_off:true},1).wait(14));

	// graph
	this.instance_10 = new lib.more_games_10_mc();
	this.instance_10.setTransform(2.2,16.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(106));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-72.3,-59.4,145,139.6);
p.frameBounds = [rect, rect=new cjs.Rectangle(-72.2,-59.3,144.9,139.5), rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-72.3,-59.4,145,139.6), new cjs.Rectangle(-71.8,-58.9,144,139.1), new cjs.Rectangle(-70.3,-57.6,142.4,137.8), new cjs.Rectangle(-68,-55.4,140.1,135.6), new cjs.Rectangle(-67.6,-52.3,139.7,132.6), new cjs.Rectangle(-68,-55.5,140.1,135.7), new cjs.Rectangle(-70.4,-58.6,142.5,138.9), new cjs.Rectangle(-71.8,-59.5,144,139.7), new cjs.Rectangle(-72.3,-60.3,146.5,140.6), new cjs.Rectangle(-72.2,-61.3,148.7,141.6), new cjs.Rectangle(-72.2,-62.2,151.1,142.5), new cjs.Rectangle(-72.2,-64.6,151.1,144.8), new cjs.Rectangle(-72.2,-71.8,158.9,152), new cjs.Rectangle(-72.2,-77.7,164.1,158), new cjs.Rectangle(-72.2,-83.3,166.4,163.6), new cjs.Rectangle(-72.2,-89.6,166.5,169.9), new cjs.Rectangle(-72.2,-96,165.6,176.2), new cjs.Rectangle(-72.2,-95.9,164.1,176.2), new cjs.Rectangle(-72.2,-95.9,162.5,176.2), new cjs.Rectangle(-72.2,-95.9,161.1,176.2), new cjs.Rectangle(-72.2,-95.9,160.2,176.2), rect=new cjs.Rectangle(-72.2,-95.9,160,176.2), rect, rect, rect, rect, new cjs.Rectangle(-74.5,-95.9,162.3,176.2), rect=new cjs.Rectangle(-72.2,-95.9,160,176.2), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-74.5,-95.9,162.3,176.2), rect=new cjs.Rectangle(-72.2,-95.9,160,176.2), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-72.3,-96,160.1,176.2), new cjs.Rectangle(-72.2,-95.1,160.6,175.4), new cjs.Rectangle(-72.2,-92.5,161.4,172.7), new cjs.Rectangle(-72.2,-88.1,162.1,168.3), new cjs.Rectangle(-72.2,-82,162.5,162.3), new cjs.Rectangle(-72.2,-74.2,162.4,154.4), new cjs.Rectangle(-72.2,-64.6,161.3,144.8), new cjs.Rectangle(-72.2,-62.2,158.6,142.5), new cjs.Rectangle(-72.2,-61.8,153.8,142), new cjs.Rectangle(-72.2,-61.4,148,141.6), new cjs.Rectangle(-72.2,-61,147.1,141.2), new cjs.Rectangle(-72.2,-60.6,146,140.8), new cjs.Rectangle(-72.2,-60.2,145,140.4), new cjs.Rectangle(-72.2,-59.8,144.9,140), new cjs.Rectangle(-72.3,-59.4,145,139.6), new cjs.Rectangle(-72.2,-58.3,144.9,138.5), new cjs.Rectangle(-72.3,-57.4,145,137.6), new cjs.Rectangle(-72.2,-58.3,144.9,138.6), rect=new cjs.Rectangle(-72.3,-59.4,145,139.6), rect, rect];


(lib.logo_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("Ak2F3QgagPgdgZIABAAQh0hjg1hFIgFgIIgCgBIgKgOIgBgCQgpAyhWBFQgWASgTALQgNAHgNgFQgWgGgZgLQhmgyg0gnQg7gvgmg1QgWgfgNggQgPgggEgiQgLhiA/g0QAnghA2gGQAdgEAaAEQAbgJAfgDQAjgEAjADQAWACAVAFQAjgZA0gGIAAAAIACAAIAKgBIACAAIADAAQAeg8A+gcQA/geBHAKQBSANAyAuQAkAgAZA2QAmgsAsgVIAAAAQA+gfBPANQBIAKAzAvQAPAOAMAPQAwAJAdAbQAXAVAQAiQAYgcAdgOQAegOAlABIgDgHIgCgNIAAgBIAAgBIgBgDIAAgBQgGg2AigcQAWgSAdgEQAhgDAZANQASAJAPASQAKgWAQgMIgBAAQAWgTAhgDQAdgEAZANQApATAGA2IAAADIABAOIAAAFIAHgIIA/gsIADgBIACgBIAIgDQA4gXA6ANQAxAJAjAkQAYAYARAlIAFAKIAAADQAKAZAGAcIAAABIACAPIAAAAQAEAlgEAqIgBALQgJBIgiBNQgeBDhLBnQgSAagTASQgLALgPgBQgaAAgfgGIAAAAQh+gXhDgcQhOghg5gvQgigdgZggIgaAVIgBAAIAEAIQABAFgKADQgIACgLgBQgqAZhDAeQgXAKgSAFQgMADgKgGQgRgKgTgQQgogjgcgcQgFAGgFACQgRAGgQAEQgiAhgoAfIgBAAIgBABQhGAyiJA9QgiAPgeAIIgLACQgMAAgLgHg");

	// animation
	this.instance = new lib.beam_light_0_mc();
	this.instance.setTransform(-220,0,1,1,30);

	this.instance.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(59).to({regX:-0.1,regY:0.1,scaleX:0.53,scaleY:0.53,x:-200.1},0).to({regX:0,regY:0,scaleX:1,scaleY:1,rotation:29.9,x:0},15).to({regX:0.1,regY:-0.1,scaleX:0.53,scaleY:0.53,rotation:30,x:200.1},15).wait(1));

	// graph
	this.instance_1 = new lib.logo_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(90));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-110,-40,220,80);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.instruction_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// icon
	this.instance = new lib.instruction_1_mc_1();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.instance_1 = new lib.bg_large_buttons_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95,-95,190,190);
p.frameBounds = [rect];


(lib.full_screen_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(2));

	// icon
	this.instance = new lib.full_screen_1_mc();

	this.instance_1 = new lib.full_screen_2_mc();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

	// bg
	this.instance_2 = new lib.bg_small_buttons_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(2));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect, rect];


(lib.free_games_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.free_games_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(39).to({y:-5},5).to({y:0},5).to({y:-5},5).to({y:0},5).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-60,-61,120,120), new cjs.Rectangle(-60,-62,120,120), new cjs.Rectangle(-60,-63,120,120), new cjs.Rectangle(-60,-64,120,120), new cjs.Rectangle(-60,-65,120,120), new cjs.Rectangle(-60,-64,120,120), new cjs.Rectangle(-60,-63,120,120), new cjs.Rectangle(-60,-62,120,120), new cjs.Rectangle(-60,-61,120,120), new cjs.Rectangle(-60,-60,120,120), new cjs.Rectangle(-60,-61,120,120), new cjs.Rectangle(-60,-62,120,120), new cjs.Rectangle(-60,-63,120,120), new cjs.Rectangle(-60,-64,120,120), new cjs.Rectangle(-60,-65,120,120), new cjs.Rectangle(-60,-64,120,120), new cjs.Rectangle(-60,-63,120,120), new cjs.Rectangle(-60,-62,120,120), new cjs.Rectangle(-60,-61,120,120), new cjs.Rectangle(-60,-60,120,120)];


(lib.free_games_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// icon
	this.instance = new lib.free_games_3_mc();
	this.instance.setTransform(0,0,0.833,0.833);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// icon
	this.instance_1 = new lib.free_games_1_mc();
	this.instance_1.setTransform(0,0,0.833,0.833);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// bg
	this.instance_2 = new lib.bg_small_buttons_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.facebook_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.facebook_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:1.17,scaleY:1.17},0).wait(1).to({scaleX:1,scaleY:1,alpha:0.801},0).wait(1).to({scaleX:1.17,scaleY:1.17,alpha:1},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect, new cjs.Rectangle(-70,-70,140,140), new cjs.Rectangle(-60,-60,120,120), new cjs.Rectangle(-70,-70,140,140)];


(lib.credits_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// icon
	this.instance = new lib.credits_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.instance_1 = new lib.bg_small_buttons_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.banner_play_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.banner_play_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(29).to({scaleX:0.83,scaleY:0.83,x:-5},10).to({x:5},10).to({scaleX:1,scaleY:1,x:0},10).wait(21));

	// bg
	this.instance_1 = new lib.banner_play_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(80));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.banner_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// icon
	this.instance = new lib.banner_play_0_mc();
	this.instance.setTransform(0,100,0.75,0.75);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// graph
	this.instance_1 = new lib.banner_2_img();
	this.instance_1.setTransform(-87,-130,0.867,0.867);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AuDUUMAAAgomIcHAAMAAAAomg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-130,180,275);
p.frameBounds = [rect];


(lib.banner_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// icon
	this.instance = new lib.banner_play_0_mc();
	this.instance.setTransform(0,100,0.75,0.75);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// graph
	this.instance_1 = new lib.banner_1_img();
	this.instance_1.setTransform(-87,-130,0.867,0.867);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AuDUTMAAAgolIcHAAMAAAAolg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-130,180,275);
p.frameBounds = [rect];


(lib.again_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// icon
	this.instance = new lib.again_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.instance_1 = new lib.bg_large_buttons_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95,-95,190,190);
p.frameBounds = [rect];


(lib.title_antiblocking_ads_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		ищем наиболее подходящий язык
		https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes
		*/
		this.stop();
		this.body_mc.gotoAndStop(0);
		/*
		
		*/
		var label_str = "en";
		var lang_str = window.navigator.language || navigator.userLanguage;
		lang_str = lang_str.split("-")[0].toLowerCase();
		/*
		
		*/
		if ((lang_str == "ru") || (lang_str == "uk") || (lang_str == "be") || (lang_str == "kk") || (lang_str == "uz"))
		{
			label_str = "ru";
		}
		if (lang_str == "de")
		{
			label_str = "de";
		}
		if (lang_str == "fr")
		{
			label_str = "fr";
		}
		if (lang_str == "it")
		{
			label_str = "it";
		}
		if (lang_str == "es")
		{
			label_str = "es";
		}
		if (lang_str == "pt")
		{
			label_str = "pt";
		}
		if (lang_str == "tr")
		{
			label_str = "tr";
		}
		if (lang_str == "ja")
		{
			label_str = "ja";
		}
		if (lang_str == "hi")
		{
			label_str = "hi";
		}
		if (lang_str == "ar")
		{
			label_str = "ar";
		}
		if (lang_str == "id")
		{
			label_str = "id";
		}
		if (lang_str == "zh")
		{
			label_str = "zh";
		}
		/*
		
		*/
		this.body_mc.gotoAndStop(label_str);
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// body
	this.body_mc = new lib.body_title_antiblocking_ads_mc();
	this.body_mc.setTransform(-0.5,-0.5,1,1,0,0,0,-0.5,-0.5);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-320,-140,640,280);
p.frameBounds = [rect];


(lib.antiblocking_ads_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.instance = new lib.title_antiblocking_ads_mc();
	this.instance.setTransform(0.5,0.5,1,1,0,0,0,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-320,-140,640,280);
p.frameBounds = [rect];


(lib.rewards_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// text
	this.instance = new lib.text_rewards_1_mc();
	this.instance.setTransform(0,-76);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// button
	this.instance_1 = new lib.rewards_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-141,180,181);
p.frameBounds = [rect];


(lib.redirect_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.remove_btn = new lib.remove_btn();
	this.remove_btn.setTransform(585,115);
	new cjs.ButtonHelper(this.remove_btn, 0, 1, 2, false, new lib.remove_btn(), 3);

	this.timeline.addTween(cjs.Tween.get(this.remove_btn).wait(1));

	// banner
	this.banner_mc = new lib.redirect_2_mc();
	this.banner_mc.setTransform(400,300);

	this.timeline.addTween(cjs.Tween.get(this.banner_mc).wait(1));

	// bg
	this.instance = new lib.redirect_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.preloader_9_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// indicator
	this.indicator_mc = new lib.preloader_6_mc();
	this.indicator_mc.setTransform(-130,-15);

	this.timeline.addTween(cjs.Tween.get(this.indicator_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-150,-35,300,70);
p.frameBounds = [rect];


(lib.orientation_lock_9_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.orientation_lock_7_mc();
	this.instance.setTransform(-18.5,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-53.5,-12,107,24);
p.frameBounds = [rect];


(lib.orientation_lock_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.orientation_lock_9_mc();
	this.instance.setTransform(0,-208);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// graph
	this.instance_1 = new lib.orientation_lock_5_mc();
	this.instance_1.setTransform(0,210);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// graph
	this.instance_2 = new lib.orientation_lock_4_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// graph
	this.instance_3 = new lib.orientation_lock_3_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-150,-250,300,500);
p.frameBounds = [rect];


(lib.orientation_lock_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.orientation_lock_10_mc();
	this.instance.setTransform(440,210);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// graph
	this.instance_1 = new lib.orientation_lock_2_mc();
	this.instance_1.setTransform(210,280.1,0.833,0.833,0,0,0,0,0.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// graph
	this.instance_2 = new lib.orientation_lock_2_mc();
	this.instance_2.setTransform(510,430,0.833,0.833,90);
	this.instance_2.alpha = 0.5;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(85,71.7,633.3,483.3);
p.frameBounds = [rect];


(lib.orientation_lock_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.orientation_lock_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("EhduAwcMAAAhg2MC7dAAAMAAABg2g");
	this.shape.setTransform(400,300);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-10,1200,620);
p.frameBounds = [rect];


(lib.InstructionScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.remove_btn = new lib.remove_btn();
	this.remove_btn.setTransform(750,50);
	new cjs.ButtonHelper(this.remove_btn, 0, 1, 2, false, new lib.remove_btn(), 3);

	this.timeline.addTween(cjs.Tween.get(this.remove_btn).wait(1));

	// text
	this.instance = new lib.instruction_2_mc();
	this.instance.setTransform(400,300);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.instance_1 = new lib.instruction_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.prev_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.nav_mc();
	this.instance.setTransform(133.3,0,0.889,0.889,0,0,180,-150,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-225.7,426.5,451.4);
p.frameBounds = [rect];


(lib.pointer_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.body_pointer_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:0.83,scaleY:0.83},14).to({scaleX:1,scaleY:1},15).wait(1));

	// animation
	this.waves_mc = new lib.animation_for_pointer_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.waves_mc).wait(30));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-112,-59,120,120);
p.frameBounds = [rect, new cjs.Rectangle(-110.6,-58.2,118.6,118.6), new cjs.Rectangle(-109.3,-57.5,117.2,117.2), new cjs.Rectangle(-107.9,-56.8,115.7,115.7), new cjs.Rectangle(-106.6,-56.1,114.3,114.3), new cjs.Rectangle(-105.3,-55.4,112.9,112.9), new cjs.Rectangle(-104,-54.7,111.5,111.5), new cjs.Rectangle(-102.6,-54,110,110), new cjs.Rectangle(-101.3,-53.3,108.6,108.6), new cjs.Rectangle(-99.9,-52.6,107.2,107.2), new cjs.Rectangle(-98.6,-51.9,105.7,105.7), new cjs.Rectangle(-97.3,-51.2,104.3,104.3), new cjs.Rectangle(-95.9,-50.5,102.9,102.9), new cjs.Rectangle(-94.6,-49.8,101.5,101.5), new cjs.Rectangle(-93.3,-49.1,100,100), new cjs.Rectangle(-94.5,-49.8,101.4,101.4), new cjs.Rectangle(-95.8,-50.4,102.7,102.7), new cjs.Rectangle(-97,-51.1,104,104), new cjs.Rectangle(-98.3,-51.7,105.4,105.4), new cjs.Rectangle(-99.5,-52.4,106.7,106.7), new cjs.Rectangle(-100.7,-53,108,108), new cjs.Rectangle(-102,-53.7,109.4,109.4), new cjs.Rectangle(-103.2,-54.4,110.7,110.7), new cjs.Rectangle(-104.5,-55,112,112), new cjs.Rectangle(-105.7,-55.7,113.4,113.4), new cjs.Rectangle(-107,-56.3,114.7,114.7), new cjs.Rectangle(-108.2,-57,116,116), new cjs.Rectangle(-109.5,-57.6,117.4,117.4), new cjs.Rectangle(-110.7,-58.3,118.7,118.7), new cjs.Rectangle(-112,-59,120,120)];


(lib.next_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.nav_mc();
	this.instance.setTransform(-133.3,0,0.889,0.889,0,0,0,-150,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-346.5,-225.7,426.5,451.4);
p.frameBounds = [rect];


(lib.location_7_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// rewards
	this.rewards_mc = new lib.rewards_mc();
	this.rewards_mc.setTransform(85,105);

	this.timeline.addTween(cjs.Tween.get(this.rewards_mc).to({_off:true},1).wait(1));

	// graph
	this.instance = new lib.location_0_7_img();
	this.instance.setTransform(-93,-128.5);

	this.instance_1 = new lib.location_1_7_img();
	this.instance_1.setTransform(-93,-128.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

	// shadow
	this.instance_2 = new lib.location_shadow_img();
	this.instance_2.setTransform(-107,-132.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(2));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AxkvKIQnnxIQUFVMACOAm0MggzABug");
	this.shape.setTransform(1,-0.1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(2));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-111.5,-147,286.6,293.8);
p.frameBounds = [rect, new cjs.Rectangle(-111.5,-147,225.2,293.8)];


(lib.indicator_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AuqCLQg2ABgngmQglgmgBg2QABg0AlgnQAnglA2gBIdqAAQA1ABAmAlQAnAngBA0QABA2gnAmQgmAmg1gBg");
	mask.setTransform(109,14);

	// text
	this.output_numbers_comp = new lib.output_numbers_1_mc();
	this.output_numbers_comp.setTransform(110.1,-19.4,0.6,0.6,0,0,0,0.1,1);

	this.output_numbers_comp.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.output_numbers_comp).wait(1));

	// indicator
	this.indicator_mc = new lib.indicator_2_mc();

	this.indicator_mc.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.indicator_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(2,2,216,26);
p.frameBounds = [rect];


(lib.hint_filter_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		устанавливаем рус. или англ. название
		https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes
		*/
		this.stop();
		this.mouseChildren = false;
		this.mouseEnabled = false;
		this.body_mc.gotoAndStop(0);
		var lang_str = window.navigator.language || navigator.userLanguage;
		lang_str = lang_str.split("-")[0].toLowerCase();
		if ((lang_str == "ru") || (lang_str == "uk") || (lang_str == "be"))
		{
			this.body_mc.gotoAndStop("ru");
		}
		else if (lang_str == "de")
		{
			this.body_mc.gotoAndStop("de");
		}
		else if (lang_str == "fr")
		{
			this.body_mc.gotoAndStop("fr");
		}
		else if (lang_str == "es")
		{
			this.body_mc.gotoAndStop("es");
		}
		else if (lang_str == "pt")
		{
			this.body_mc.gotoAndStop("pt");
		}
		else
		{
			this.body_mc.gotoAndStop("en");
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// body
	this.body_mc = new lib.body_hint_filter_mc();
	this.body_mc.setTransform(0,0,1,1,0,0,0,-0.5,-0.5);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-89.5,-29.5,210,150);
p.frameBounds = [rect];


(lib.heroes_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// hero
	this.container_1 = new lib.face_all();
	this.container_1.setTransform(360,300);

	this.timeline.addTween(cjs.Tween.get(this.container_1).wait(1).to({skewY:180,x:438},0).wait(1));

	// bg
	this.instance = new lib.background_1_img();
	this.instance.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(2));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-201.5,0,1201.5,600);
p.frameBounds = [rect, new cjs.Rectangle(-200,0,1200,600)];


(lib.animation_hint_filter_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_149 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(149).call(this.frame_149).wait(1));

	// animation
	this.instance = new lib.hint_filter_mc();
	this.instance.setTransform(0.5,0.5,1,1,0,0,0,0.5,0.5);
	this.instance.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(59).to({alpha:1},10).wait(70).to({alpha:0.012},10).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-89.5,-29.5,210,150);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.CurtainScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.curtain_0_mc();
	this.body_mc.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-1200,0,3200,600);
p.frameBounds = [rect];


(lib.CopyrightScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// screen
	this.screen_mc = new lib.copyright_2_mc();
	this.screen_mc.setTransform(1000,600,1,1,0,0,0,600,300);

	this.timeline.addTween(cjs.Tween.get(this.screen_mc).wait(1));

	// bg
	this.instance = new lib.copyright_1_mc();
	this.instance.alpha = 0.801;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.radio_button_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// button_0
	this.button_0_mc = new lib.radio_button_1_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.button_0_mc).wait(1));

	// button_1
	this.button_1_mc = new lib.radio_button_1_1_mc();
	this.button_1_mc.setTransform(0,40);

	this.timeline.addTween(cjs.Tween.get(this.button_1_mc).wait(1));

	// button_2
	this.button_2_mc = new lib.radio_button_1_2_mc();
	this.button_2_mc.setTransform(0,80);

	this.timeline.addTween(cjs.Tween.get(this.button_2_mc).wait(1));

	// button_3
	this.button_3_mc = new lib.radio_button_1_3_mc();
	this.button_3_mc.setTransform(0,120);

	this.timeline.addTween(cjs.Tween.get(this.button_3_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,300,160);
p.frameBounds = [rect];


(lib.radio_button_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		* @author edapskov
		* @copyright 2018 edapskov v 1.0
		*/
		createjs.EventDispatcher.initialize(this);
		/*
		
		*/
		this.gotoAndStop(0);
		this.mouseEnabled = true;
		this.mouseChildren = true;
		/*
		
		*/
		var container_mc = this.body_mc;
		container_mc.gotoAndStop(0);
		container_mc.mouseEnabled = true;
		container_mc.mouseChildren = true;
		/*
		
		*/
		var _that = this;
		var _value_num = 0;
		var _totalButtons_num = Number(container_mc.numChildren);
		/*
		
		*/
		this.setValueFunc = function(value_num)
		{
			_updateValueFunc(value_num);
		}
		/*
		
		*/
		this.getValueFunc = function()
		{
			return _getValueFunc();
		}
		/*
		
		*/
		function _updateButtonsFunc()
		{
			/*
			
			*/
			var button_mc;
			var i = 0;
			/*
			
			*/
			while(i < _totalButtons_num)
			{
				/*
				
				*/
				if(container_mc["button_" + i + "_mc"])
				{
					/*
					
					*/
					button_mc = container_mc["button_" + i + "_mc"];
					button_mc.gotoAndStop(0);
					button_mc.name = "button_" + i + "_mc";
					/*
					
					*/
					if(i == _value_num)
					{
						/*
						
						*/
						button_mc.mouseEnabled = false;
						button_mc.mouseChildren = false;
						button_mc.cursor = "default";
						button_mc.removeEventListener("click", _onClickButtonMcFunc, false);
						/*
						
						*/
						if(button_mc.check_mc)
						{
							button_mc.check_mc.gotoAndStop(1);
						}
					}
					else
					{
						/*
						
						*/
						button_mc.mouseEnabled = true;
						button_mc.mouseChildren = true;
						button_mc.cursor = "pointer";
						button_mc.addEventListener("click", _onClickButtonMcFunc, false);
						/*
						
						*/
						if(button_mc.check_mc)
						{
							button_mc.check_mc.gotoAndStop(0);
						}
					}
				}
				/*
				
				*/
				i++;
			}
		}
		/*
		
		*/
		function _onClickButtonMcFunc(event)
		{
			var current_mc = event.currentTarget;
			var temp_arr = current_mc.name.split("_");
			_updateValueFunc(temp_arr[1]);
		}
		/*
		 
		*/
		function _updateValueFunc(value_num)
		{
			/*
			
			*/
			if(value_num === undefined)
			{
				value_num = 0;
			}
			else
			{
				value_num = Number(value_num);
			}
			/*
			
			*/
			if(value_num < 0)
			{
				value_num = 0;
			}
			else if(value_num >= _totalButtons_num)
			{
				value_num = Number(_totalButtons_num - 1);
			}
			/*
			
			*/
			_value_num = value_num;
			/*
			
			*/
			_updateButtonsFunc();
			/*
			
			*/
			var user_event = new createjs.Event("change_radio_button");
			user_event.numberValue = _value_num;
			_that.dispatchEvent(user_event);
		}
		/*
		
		*/
		function _getValueFunc()
		{
			return _value_num;
		}
		/*
		
		*/
		_updateButtonsFunc();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// body
	this.body_mc = new lib.radio_button_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,300,160);
p.frameBounds = [rect];


(lib.GravityExplosionMC = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		* @author edapskov
		* @copyright 2019 edapskov v 1.0
		*/
		this.gotoAndStop(0);
		this.mouseEnabled = false;
		this.mouseChildren = false;
		var body_mc = this.body_mc;
		body_mc.gotoAndStop(0);
		var example_mc = body_mc.example_mc;
		example_mc.gotoAndStop(0);
		example_mc.visible = false;
		/*
		переменные
		*/
		var _that = this;
		var _particleMaxSpeed_num = 4;
		var _particleFadeSpeed_num = 0.01;
		var _particleTotal_num = 25;
		var _particleRange_num = 100;
		var _gravity_num = 0.4;
		/*
		функция добавления частиц
		*/
		function _createExplosionFunc()
		{
			/*
			
			*/
			var particle_mc;
			var i = 0;
			/*
			
			*/
			while (i < _particleTotal_num)
			{
				/*
				
				*/
				var particle_mc = new lib.ParticleGravityExplosionMC();
				body_mc.addChild(particle_mc);
				particle_mc.gotoAndStop(0);
				particle_mc.gotoAndStop(Math.floor(Math.random() * particle_mc.totalFrames));
				particle_mc.x = 0;
				particle_mc.y = 0;
				particle_mc.rotation = Math.random() * 360;
				particle_mc.alpha = Math.random() * (1 - 0.5) + 0.5;
				/*
				
				*/
				particle_mc.boundyLeft_num = - _particleRange_num;
				particle_mc.boundyTop_num = - _particleRange_num;
				particle_mc.boundyRight_num = _particleRange_num;
				particle_mc.boundyBottom_num = _particleRange_num;
				/*
				
				*/
				particle_mc.speedX_num = Math.random() * _particleMaxSpeed_num - Math.random() * _particleMaxSpeed_num;
				particle_mc.speedY_num = Math.random() * _particleMaxSpeed_num - (Math.random() * _particleMaxSpeed_num);
				particle_mc.speedX_num *= _particleMaxSpeed_num;
				particle_mc.speedY_num *= _particleMaxSpeed_num;
				/*
				
				*/
				particle_mc.fadeSpeed_num = Math.random() * _particleFadeSpeed_num;
				/*
				
				*/
				particle_mc.addEventListener("tick", _onTickParticleFunc, false);
				/*
				
				*/
				i++;
			}
		}
		/*
		обновляем в каждом кадре
		*/
		function _onTickParticleFunc(event)
		{
			/*
			получаем частицу
			*/
			var target_mc = event.target;
			//target_mc.gotoAndStop(0);
			/*
			
			*/
			target_mc.alpha -= target_mc.fadeSpeed_num;
			target_mc.x += target_mc.speedX_num;
			target_mc.y += target_mc.speedY_num;
			/*
			
			*/
			if(target_mc.speedY_num < _particleMaxSpeed_num)
			{
				target_mc.speedY_num += _gravity_num;
			}
			/*
			
			*/
			if (target_mc.alpha <= 0 ||	target_mc.x < target_mc.boundyLeft_num || target_mc.x > target_mc.boundyRight_num || target_mc.y < target_mc.boundyTop_num || target_mc.y > target_mc.boundyBottom_num)
			{
				/*
				
				*/
				target_mc.parent.removeChild(target_mc);
				/*
				
				*/
				_particleTotal_num--;
				if(_particleTotal_num <= 0)
				{
					_that.parent.removeChild(_that);
				}
			}
		}
		/*
		запускаем
		*/
		_createExplosionFunc();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// body
	this.body_mc = new lib.gravity_explosion_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-18,-18,36,36);
p.frameBounds = [rect];


(lib.sound_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(2));

	// icon
	this.instance = new lib.sound_1_mc();

	this.instance_1 = new lib.sound_2_mc();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

	// bg
	this.instance_2 = new lib.bg_small_buttons_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(2));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect, rect];


(lib.play_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.play_0_mc();
	this.instance.setTransform(0,0,0.842,0.842);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:0.95,scaleY:0.95},0).wait(1).to({scaleX:0.84,scaleY:0.84,alpha:0.801},0).wait(1).to({scaleX:0.95,scaleY:0.95,alpha:1},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect, new cjs.Rectangle(-90,-90,180,180), new cjs.Rectangle(-80,-80,160,160), new cjs.Rectangle(-90,-90,180,180)];


(lib.photo_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.photo_0_mc();
	this.instance.setTransform(0,0,0.842,0.842);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:0.95,scaleY:0.95},0).wait(1).to({scaleX:0.84,scaleY:0.84,alpha:0.801},0).wait(1).to({scaleX:0.95,scaleY:0.95,alpha:1},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect, new cjs.Rectangle(-90,-90,180,180), new cjs.Rectangle(-80,-80,160,160), new cjs.Rectangle(-90,-90,180,180)];


(lib.next_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.next_0_mc();
	this.instance.setTransform(0,0,0.842,0.842);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:0.95,scaleY:0.95},0).wait(1).to({scaleX:0.84,scaleY:0.84,alpha:0.801},0).wait(1).to({scaleX:0.95,scaleY:0.95,alpha:1},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect, new cjs.Rectangle(-90,-90,180,180), new cjs.Rectangle(-80,-80,160,160), new cjs.Rectangle(-90,-90,180,180)];


(lib.more_games_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.more_games_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApNOEQhXgBg9g9Qg9g+gBhWIAA1jQABhWA9g+QA9g9BXgBISbAAQBWABA+A9QA9A+ABBWIAAVjQgBBWg9A+Qg+A9hWABg");
	this.shape.setTransform(0,-9);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-99,160,180);
p.frameBounds = [rect];


(lib.more_games_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.more_games_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(4));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-99,160,180);
p.frameBounds = [rect, rect, rect, rect];


(lib.logo_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.logo_0_mc();
	this.instance.setTransform(0,0,0.909,0.909);

	this.instance_1 = new lib.logo_1_mc();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1,p:{scaleX:1,scaleY:1,alpha:1}}]},1).to({state:[{t:this.instance_1,p:{scaleX:0.909,scaleY:0.909,alpha:0.801}}]},1).to({state:[{t:this.instance_1,p:{scaleX:1,scaleY:1,alpha:1}}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-372.6,-230.8,472.7,461.7);
p.frameBounds = [rect, new cjs.Rectangle(-110,-40,220,80), new cjs.Rectangle(-100,-36.3,200,72.7), new cjs.Rectangle(-110,-40,220,80)];


(lib.instruction_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.instruction_0_mc();
	this.instance.setTransform(0,0,0.842,0.842);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:0.95,scaleY:0.95},0).wait(1).to({scaleX:0.84,scaleY:0.84,alpha:0.801},0).wait(1).to({scaleX:0.95,scaleY:0.95,alpha:1},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect, new cjs.Rectangle(-90,-90,180,180), new cjs.Rectangle(-80,-80,160,160), new cjs.Rectangle(-90,-90,180,180)];


(lib.free_games_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.free_games_0_mc();
	this.instance.setTransform(0,0,0.917,0.917);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:1,scaleY:1},0).wait(1).to({scaleX:0.92,scaleY:0.92,alpha:0.801},0).wait(1).to({scaleX:1,scaleY:1,alpha:1},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect, new cjs.Rectangle(-60,-60,120,120), new cjs.Rectangle(-55,-55,110,110), new cjs.Rectangle(-60,-60,120,120)];


(lib.credits_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.credits_0_mc();
	this.instance.setTransform(0,0,0.917,0.917);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:1,scaleY:1},0).wait(1).to({scaleX:0.92,scaleY:0.92,alpha:0.801},0).wait(1).to({scaleX:1,scaleY:1,alpha:1},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect, new cjs.Rectangle(-60,-60,120,120), new cjs.Rectangle(-55,-55,110,110), new cjs.Rectangle(-60,-60,120,120)];


(lib.again_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.again_0_mc();
	this.instance.setTransform(0,0,0.842,0.842);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:0.95,scaleY:0.95},0).wait(1).to({scaleX:0.84,scaleY:0.84,alpha:0.801},0).wait(1).to({scaleX:0.95,scaleY:0.95,alpha:1},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect, new cjs.Rectangle(-90,-90,180,180), new cjs.Rectangle(-80,-80,160,160), new cjs.Rectangle(-90,-90,180,180)];


(lib.AntiBlockingAdsScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.remove_btn = new lib.remove_btn();
	this.remove_btn.setTransform(750,50);
	new cjs.ButtonHelper(this.remove_btn, 0, 1, 2, false, new lib.remove_btn(), 3);

	this.timeline.addTween(cjs.Tween.get(this.remove_btn).wait(1));

	// text
	this.instance = new lib.antiblocking_ads_2_mc();
	this.instance.setTransform(400,300);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.instance_1 = new lib.antiblocking_ads_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-210,-10,1220,620);
p.frameBounds = [rect];


(lib.RedirectScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.redirect_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.PreloaderScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// logo
	this.logo_mc = new lib.preloader_5_mc();
	this.logo_mc.setTransform(400,260);

	this.timeline.addTween(cjs.Tween.get(this.logo_mc).wait(1));

	// play
	this.play_mc = new lib.preloader_12_mc();
	this.play_mc.setTransform(400,495);

	this.timeline.addTween(cjs.Tween.get(this.play_mc).wait(1));

	// indicator
	this.indicator_mc = new lib.preloader_9_mc();
	this.indicator_mc.setTransform(400,495);

	this.timeline.addTween(cjs.Tween.get(this.indicator_mc).wait(1));

	// bg
	this.bg_mc = new lib.preloader_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.bg_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.OrientationLockScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// screen
	this.screen_mc = new lib.orientation_lock_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.screen_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-10,1200,620);
p.frameBounds = [rect];


(lib.WelcomeScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.instance = new lib.logo_0_mc();
	this.instance.setTransform(110,40,0.909,0.909);

	this.moreGames_btn = new lib.more_games_btn();
	this.moreGames_btn.setTransform(400,920);
	new cjs.ButtonHelper(this.moreGames_btn, 0, 1, 2, false, new lib.more_games_btn(), 3);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(760,40,0.583,0.583);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(690.1,-49.9,0.583,0.583,0,0,0,0.1,0.1);

	this.freeGames_mc = new lib.free_games_btn();
	this.freeGames_mc.setTransform(400,820,0.727,0.727);
	new cjs.ButtonHelper(this.freeGames_mc, 0, 1, 2, false, new lib.free_games_btn(), 3);

	this.credits_btn = new lib.credits_btn();
	this.credits_btn.setTransform(570,550,0.727,0.727);
	new cjs.ButtonHelper(this.credits_btn, 0, 1, 2, false, new lib.credits_btn(), 3);

	this.instruction_btn = new lib.instruction_btn();
	this.instruction_btn.setTransform(400,700);
	new cjs.ButtonHelper(this.instruction_btn, 0, 1, 2, false, new lib.instruction_btn(), 3);

	this.play_btn = new lib.play_btn();
	this.play_btn.setTransform(690,510);
	new cjs.ButtonHelper(this.play_btn, 0, 1, 2, false, new lib.play_btn(), 3);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(110,-50);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.logo_btn},{t:this.play_btn},{t:this.instruction_btn},{t:this.credits_btn},{t:this.freeGames_mc},{t:this.fullScreen_mc},{t:this.sound_mc},{t:this.moreGames_btn},{t:this.instance}]}).wait(1));

	// title
	this.instance_1 = new lib.animation_title_mc();
	this.instance_1.setTransform(400,430);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// decor
	this.instance_2 = new lib.lower_shadow_mc();
	this.instance_2.setTransform(-200,400);
	this.instance_2.alpha = 0.301;
	this.instance_2.cache(-2,-2,1204,204);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// heroes
	this.instance_3 = new lib.heroes_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// bg
	this.instance_4 = new lib.background_1_img();
	this.instance_4.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-262.6,-280.8,1262.7,1281.9);
p.frameBounds = [rect];


(lib.photoContainer_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// logo
	this.logo_btn = new lib.logotype_mc();
	this.logo_btn.setTransform(100,575.1,0.529,0.529,0,0,0,0,0.1);

	this.timeline.addTween(cjs.Tween.get(this.logo_btn).wait(1));

	// heroes
	this.heroes_mc = new lib.heroes_mc();

	this.timeline.addTween(cjs.Tween.get(this.heroes_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-201.5,0,1201.5,600);
p.frameBounds = [rect];


(lib.locations_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// location_7
	this.location_7 = new lib.location_7_mc();
	this.location_7.setTransform(187,145,0.868,0.868);

	this.timeline.addTween(cjs.Tween.get(this.location_7).wait(1));

	// location_6
	this.location_6 = new lib.location_6_mc();
	this.location_6.setTransform(-3,65,0.868,0.868);

	this.timeline.addTween(cjs.Tween.get(this.location_6).wait(1));

	// location_5
	this.location_5 = new lib.location_5_mc();
	this.location_5.setTransform(-190,145,0.868,0.868);

	this.timeline.addTween(cjs.Tween.get(this.location_5).wait(1));

	// location_4
	this.location_4 = new lib.location_4_mc();
	this.location_4.setTransform(287,-87,0.868,0.868);

	this.timeline.addTween(cjs.Tween.get(this.location_4).wait(1));

	// location_3
	this.location_3 = new lib.location_3_mc();
	this.location_3.setTransform(91.9,-167.1,0.868,0.868,0,0,0,-0.1,-0.1);

	this.timeline.addTween(cjs.Tween.get(this.location_3).wait(1));

	// location_2
	this.location_2 = new lib.location_2_mc();
	this.location_2.setTransform(-98,-167,0.868,0.868);

	this.timeline.addTween(cjs.Tween.get(this.location_2).wait(1));

	// location_1
	this.location_1 = new lib.location_1_mc();
	this.location_1.setTransform(-290.1,-87.1,0.868,0.868,0,0,0,-0.1,-0.1);

	this.timeline.addTween(cjs.Tween.get(this.location_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-386.7,-294.6,772.4,567);
p.frameBounds = [rect];


(lib.indicator_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// indicator
	this.indicator_mc = new lib.indicator_1_mc();
	this.indicator_mc.setTransform(-110,-15);

	this.timeline.addTween(cjs.Tween.get(this.indicator_mc).wait(1));

	// bg
	this.instance = new lib.indicator_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-140,-47,280,87);
p.frameBounds = [rect];


(lib.filters_open_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// hint
	this.instance = new lib.animation_hint_filter_mc();
	this.instance.setTransform(-105,-135);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(50));

	// animation
	this.instance_1 = new lib.filters_body_open_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({alpha:0.801},19).to({alpha:1},30).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-194.5,-164.5,239.5,189.5);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.filters_container_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.exit_mc = new lib.filters_exit_mc();
	this.exit_mc.setTransform(0,-145);

	this.open_mc = new lib.filters_open_mc();
	this.open_mc.setTransform(0,-155);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.open_mc},{t:this.exit_mc}]}).wait(1));

	// title
	this.instance = new lib.corner_filters_mc();
	this.instance.setTransform(118,-58,0.833,0.833);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// filters
	this.filters_mc = new lib.radio_button_1_mc();
	this.filters_mc.setTransform(-120,-65);

	this.timeline.addTween(cjs.Tween.get(this.filters_mc).wait(1));

	// bg
	this.instance_1 = new lib.filters_bg_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-194.5,-319.5,395.3,449.5);
p.frameBounds = [rect];


(lib.filters_animation_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{open:0,exit:9});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}
	this.frame_19 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(10).call(this.frame_19).wait(1));

	// animation
	this.filters_container_mc = new lib.filters_container_mc();
	this.filters_container_mc.setTransform(400,730);

	this.timeline.addTween(cjs.Tween.get(this.filters_container_mc).to({y:450},9).to({y:730},10).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(205.5,410.5,395.3,449.5);
p.frameBounds = [rect, new cjs.Rectangle(205.5,379.4,395.3,449.5), new cjs.Rectangle(205.5,348.3,395.3,449.5), new cjs.Rectangle(205.5,317.2,395.3,449.5), new cjs.Rectangle(205.5,286.1,395.3,449.5), new cjs.Rectangle(205.5,255,395.3,449.5), new cjs.Rectangle(205.5,223.9,395.3,449.5), new cjs.Rectangle(205.5,192.7,395.3,449.5), new cjs.Rectangle(205.5,161.6,395.3,449.5), new cjs.Rectangle(205.5,130.5,395.3,449.5), new cjs.Rectangle(205.5,158.5,395.3,449.5), new cjs.Rectangle(205.5,186.5,395.3,449.5), new cjs.Rectangle(205.5,214.5,395.3,449.5), new cjs.Rectangle(205.5,242.5,395.3,449.5), new cjs.Rectangle(205.5,270.5,395.3,449.5), new cjs.Rectangle(205.5,298.5,395.3,449.5), new cjs.Rectangle(205.5,326.5,395.3,449.5), new cjs.Rectangle(205.5,354.5,395.3,449.5), new cjs.Rectangle(205.5,382.5,395.3,449.5), new cjs.Rectangle(205.5,410.5,395.3,449.5)];


(lib.SelectionScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.moreGames_btn = new lib.more_games_btn();
	this.moreGames_btn.setTransform(400,900,0.875,0.875);
	new cjs.ButtonHelper(this.moreGames_btn, 0, 1, 2, false, new lib.more_games_btn(), 3);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(760,40,0.583,0.583);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(690.1,-49.9,0.583,0.583,0,0,0,0.1,0.1);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(110,-50);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.logo_btn},{t:this.fullScreen_mc},{t:this.sound_mc},{t:this.moreGames_btn}]}).wait(1));

	// locations
	this.locations_mc = new lib.locations_mc();
	this.locations_mc.setTransform(400,300);

	this.timeline.addTween(cjs.Tween.get(this.locations_mc).wait(1));

	// decor
	this.instance = new lib.lower_shadow_mc();
	this.instance.setTransform(-200,400);
	this.instance.alpha = 0.301;
	this.instance.cache(-2,-2,1204,204);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.instance_1 = new lib.background_2_img();
	this.instance_1.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-262.6,-280.8,1262.7,1251.8);
p.frameBounds = [rect];


(lib.ResultScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// filters
	this.filters_animation_mc = new lib.filters_animation_mc();
	this.filters_animation_mc.setTransform(0,600);

	this.timeline.addTween(cjs.Tween.get(this.filters_animation_mc).wait(1));

	// btn
	this.facebook_btn = new lib.facebook_btn();
	this.facebook_btn.setTransform(100,700);
	new cjs.ButtonHelper(this.facebook_btn, 0, 1, 2, false, new lib.facebook_btn(), 3);

	this.freeGames_mc = new lib.free_games_btn();
	this.freeGames_mc.setTransform(580,700,0.727,0.727);
	new cjs.ButtonHelper(this.freeGames_mc, 0, 1, 2, false, new lib.free_games_btn(), 3);

	this.photo_btn = new lib.photo_btn();
	this.photo_btn.setTransform(700,500);
	new cjs.ButtonHelper(this.photo_btn, 0, 1, 2, false, new lib.photo_btn(), 3);

	this.playAgain_btn = new lib.again_btn();
	this.playAgain_btn.setTransform(100,500);
	new cjs.ButtonHelper(this.playAgain_btn, 0, 1, 2, false, new lib.again_btn(), 3);

	this.next_mc = new lib.next_mc();
	this.next_mc.setTransform(480,540);

	this.prev_mc = new lib.prev_mc();
	this.prev_mc.setTransform(320,540);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(760,40,0.583,0.583);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(760.1,-39.9,0.583,0.583,0,0,0,0.1,0.1);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(110,-50);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.logo_btn},{t:this.fullScreen_mc},{t:this.sound_mc},{t:this.prev_mc},{t:this.next_mc},{t:this.playAgain_btn},{t:this.photo_btn},{t:this.freeGames_mc},{t:this.facebook_btn}]}).wait(1));

	// banners
	this.banner_2_mc = new lib.banner_2_mc();
	this.banner_2_mc.setTransform(720,-200,0.923,0.923);

	this.banner_1_mc = new lib.banner_1_mc();
	this.banner_1_mc.setTransform(80,-200,0.923,0.923);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.banner_1_mc},{t:this.banner_2_mc}]}).wait(1));

	// decor
	this.instance = new lib.lower_shadow_mc();
	this.instance.setTransform(-200,400);
	this.instance.alpha = 0.012;
	this.instance.cache(-2,-2,1204,204);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// photoContainer
	this.photoContainer_mc = new lib.photoContainer_mc();

	this.timeline.addTween(cjs.Tween.get(this.photoContainer_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-262.6,-319.9,1262.7,1780);
p.frameBounds = [rect];


(lib.quest_7_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// pointers
	this.pointer_2 = new lib.pointer_mc();
	this.pointer_2.setTransform(460,-80);

	this.pointer_1 = new lib.pointer_mc();
	this.pointer_1.setTransform(135,200,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.pointer_1,p:{skewY:180,x:135,y:200,rotation:0,skewX:0,regX:0,regY:0}},{t:this.pointer_2}]}).to({state:[{t:this.pointer_1,p:{skewY:0,x:340,y:-80,rotation:0,skewX:0,regX:0,regY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewY:0,x:655,y:418,rotation:28.5,skewX:0,regX:0,regY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewY:0,x:340,y:-80,rotation:0,skewX:0,regX:0,regY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewY:135,x:92,y:340,rotation:0,skewX:-45,regX:0,regY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewY:0,x:340,y:-80,rotation:0,skewX:0,regX:0,regY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewY:149.5,x:140.2,y:455.1,rotation:0,skewX:-30.5,regX:-0.1,regY:0.1}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewY:0,x:340,y:-80,rotation:0,skewX:0,regX:0,regY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewY:0,x:655,y:220,rotation:0,skewX:0,regX:0,regY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewY:0,x:340,y:-80,rotation:0,skewX:0,regX:0,regY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewY:180,x:77,y:200,rotation:0,skewX:0,regX:0,regY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewY:0,x:340,y:-80,rotation:0,skewX:0,regX:0,regY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewY:0,x:695,y:240,rotation:0,skewX:0,regX:0,regY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewY:0,x:340,y:-80,rotation:0,skewX:0,regX:0,regY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewY:0,x:340,y:-80,rotation:0,skewX:0,regX:0,regY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewY:156.3,x:145,y:345,rotation:0,skewX:-23.7,regX:0,regY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewY:0,x:340,y:-80,rotation:0,skewX:0,regX:0,regY:0}},{t:this.pointer_2}]},1).wait(1));

	// arrows
	this.object_2 = new lib.arrow_35_mc();
	this.object_2.setTransform(374.5,88.5,0.736,0.736,-37.7,0,0,-1,0.1);

	this.object_4 = new lib.arrow_36_mc();
	this.object_4.setTransform(496.8,272.6,0.881,0.881,45,0,0,-1.4,-1);

	this.object_6 = new lib.arrow_37_mc();
	this.object_6.setTransform(273.7,329.1,0.881,0.881,0,0,0,-1.5,-1);

	this.object_10 = new lib.arrow_38_mc();
	this.object_10.setTransform(404.4,374.9,0.736,0.736,0,-160.8,19.2,-0.9,-0.1);

	this.object_12 = new lib.arrow_39_mc();
	this.object_12.setTransform(311.6,332.6,0.736,0.736,0,-136.8,43.2,-0.8,0.1);

	this.object_14 = new lib.arrow_40_mc();
	this.object_14.setTransform(259.8,302.7,0.736,0.736,-66,0,0,-1,0.1);

	this.object_15 = new lib.arrow_41_mc();
	this.object_15.setTransform(433.5,195.3,0.847,0.847,-45,0,0,-1.5,-1);

	this.object_17 = new lib.arrow_42_mc();
	this.object_17.setTransform(439.6,200.4,0.736,0.736,0,141.5,-38.5,-0.8,-0.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.object_2}]},1).to({state:[]},1).to({state:[{t:this.object_4}]},1).to({state:[]},1).to({state:[{t:this.object_6}]},1).to({state:[]},1).to({state:[{t:this.object_10}]},3).to({state:[]},1).to({state:[{t:this.object_12}]},1).to({state:[]},1).to({state:[{t:this.object_14}]},1).to({state:[{t:this.object_15}]},1).to({state:[]},1).to({state:[{t:this.object_17}]},1).wait(1));

	// indicator
	this.instance = new lib.hint_mc();
	this.instance.setTransform(382,-260,0.868,0.867);

	this.indicator_mc = new lib.indicator_mc();
	this.indicator_mc.setTransform(382,-160);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]}).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:390,y:40}},{t:this.instance,p:{scaleX:0.694,scaleY:0.694,x:390,y:125}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).wait(1));

	// objects
	this.object_1 = new lib.object_1_7_mc();
	this.object_1.setTransform(117,188);

	this.object_3 = new lib.object_3_7_mc();
	this.object_3.setTransform(713,418);

	this.object_5 = new lib.object_5_7_mc();
	this.object_5.setTransform(89,347);

	this.object_7 = new lib.object_7_7_mc();
	this.object_7.setTransform(88,460);

	this.object_8 = new lib.object_8_7_mc();
	this.object_8.setTransform(400,280);

	this.object_9 = new lib.object_9_7_mc();
	this.object_9.setTransform(677,214);

	this.object_11 = new lib.object_11_7_mc();
	this.object_11.setTransform(59,187);

	this.object_13 = new lib.object_13_7_mc();
	this.object_13.setTransform(734,213);

	this.object_16 = new lib.object_16_7_mc();
	this.object_16.setTransform(89,344);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.object_1}]}).to({state:[]},1).to({state:[{t:this.object_3}]},1).to({state:[]},1).to({state:[{t:this.object_5}]},1).to({state:[]},1).to({state:[{t:this.object_7}]},1).to({state:[{t:this.object_8}]},1).to({state:[{t:this.object_9}]},1).to({state:[]},1).to({state:[{t:this.object_11}]},1).to({state:[]},1).to({state:[{t:this.object_13}]},1).to({state:[]},1).to({state:[{t:this.object_16}]},2).to({state:[]},1).wait(1));

	// objects
	this.subject_1 = new lib.animation7_2();
	this.subject_1.setTransform(361.5,300);

	this.subject_2 = new lib.animation7_4();
	this.subject_2.setTransform(361.5,300);

	this.subject_3 = new lib.animation7_6();
	this.subject_3.setTransform(361.5,300);

	this.subject_4 = new lib.animation7_8();
	this.subject_4.setTransform(361.5,300);

	this.subject_5 = new lib.animation7_10();
	this.subject_5.setTransform(361.5,300);

	this.subject_6 = new lib.animation7_12();
	this.subject_6.setTransform(361.5,300);

	this.subject_7 = new lib.animation7_14();
	this.subject_7.setTransform(361.5,300);

	this.subject_8 = new lib.animation7_15();
	this.subject_8.setTransform(361.5,300);

	this.subject_9 = new lib.animation7_17();
	this.subject_9.setTransform(361.5,300);

	this.subject_10 = new lib.animation7_19();
	this.subject_10.setTransform(361.5,300);

	this.subject_11 = new lib.animation7_21();
	this.subject_11.setTransform(361.5,300);

	this.subject_12 = new lib.animation7_23();
	this.subject_12.setTransform(361.5,300);

	this.subject_13 = new lib.animation7_25();
	this.subject_13.setTransform(361.5,300);

	this.subject_14 = new lib.animation7_27();
	this.subject_14.setTransform(361.5,300);

	this.subject_15 = new lib.animation7_29();
	this.subject_15.setTransform(361.5,300);

	this.subject_16 = new lib.animation7_31();
	this.subject_16.setTransform(361.5,300);

	this.subject_17 = new lib.animation7_33();
	this.subject_17.setTransform(361.5,300);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.subject_1}]}).to({state:[{t:this.subject_2}]},1).to({state:[{t:this.subject_3}]},1).to({state:[{t:this.subject_4}]},1).to({state:[{t:this.subject_5}]},1).to({state:[{t:this.subject_6}]},1).to({state:[{t:this.subject_7}]},1).to({state:[{t:this.subject_8}]},1).to({state:[{t:this.subject_9}]},1).to({state:[{t:this.subject_10}]},1).to({state:[{t:this.subject_11}]},1).to({state:[{t:this.subject_12}]},1).to({state:[{t:this.subject_13}]},1).to({state:[{t:this.subject_14}]},1).to({state:[{t:this.subject_15}]},1).to({state:[{t:this.subject_16}]},1).to({state:[{t:this.subject_17}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-329.4,1123,929.4);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-200,-139,1123,739), rect=new cjs.Rectangle(-200,-329.4,1123,929.4), rect, rect, rect, rect, rect, rect, rect, rect];


(lib.quest_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// pointers
	this.pointer_2 = new lib.pointer_mc();
	this.pointer_2.setTransform(460,-80);

	this.pointer_1 = new lib.pointer_mc();
	this.pointer_1.setTransform(680,167,1,1,-13);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.pointer_1,p:{rotation:-13,x:680,y:167,skewX:0,skewY:0}},{t:this.pointer_2}]}).to({state:[{t:this.pointer_1,p:{rotation:0,x:340,y:-80,skewX:0,skewY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:130,y:355,skewX:-31.2,skewY:148.8}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:340,y:-80,skewX:0,skewY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:45,x:680,y:450,skewX:0,skewY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:340,y:-80,skewX:0,skewY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:88,y:470,skewX:-45,skewY:135}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:340,y:-80,skewX:0,skewY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:340,y:-80,skewX:0,skewY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:76,y:200,skewX:18,skewY:-162}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:340,y:-80,skewX:0,skewY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:155,y:200,skewX:0,skewY:180}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:340,y:-80,skewX:0,skewY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:-12.7,x:675,y:317,skewX:0,skewY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:340,y:-80,skewX:0,skewY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:155,y:200,skewX:0,skewY:180}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:340,y:-80,skewX:0,skewY:0}},{t:this.pointer_2}]},1).wait(1));

	// arrows
	this.object_2 = new lib.arrow_26_mc();
	this.object_2.setTransform(431.3,475.9,0.847,0.847,180,0,0,-1.5,-1);

	this.object_4 = new lib.arrow_27_mc();
	this.object_4.setTransform(474.1,453.4,0.889,0.889,-90,0,0,-1.5,-1);

	this.object_6 = new lib.arrow_28_mc();
	this.object_6.setTransform(285.4,311.2,0.949,0.949,-37,0,0,-1.5,-0.9);

	this.object_8 = new lib.arrow_29_mc();
	this.object_8.setTransform(396.6,255.5,0.736,0.736,-45,0,0,-0.9,0.1);

	this.object_9 = new lib.arrow_30_mc();
	this.object_9.setTransform(275,305.8,0.767,0.767,-90,0,0,-1,0);

	this.object_11 = new lib.arrow_31_mc();
	this.object_11.setTransform(398.2,290.5,1,1,-45,0,0,-1.6,-1);

	this.object_13 = new lib.arrow_32_mc();
	this.object_13.setTransform(385.1,299,1,1,-33,0,0,-1.6,-1);

	this.object_15 = new lib.arrow_33_mc();
	this.object_15.setTransform(386.5,302,1,1,0,0,0,-1.5,-1);

	this.object_17 = new lib.arrow_34_mc();
	this.object_17.setTransform(349.6,295.4,0.736,0.736,-32.6,0,0,-0.8,0.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.object_2}]},1).to({state:[]},1).to({state:[{t:this.object_4}]},1).to({state:[]},1).to({state:[{t:this.object_6}]},1).to({state:[]},1).to({state:[{t:this.object_8}]},1).to({state:[{t:this.object_9}]},1).to({state:[]},1).to({state:[{t:this.object_11}]},1).to({state:[]},1).to({state:[{t:this.object_13}]},1).to({state:[]},1).to({state:[{t:this.object_15}]},1).to({state:[]},1).to({state:[{t:this.object_17}]},1).wait(1));

	// indicator
	this.instance = new lib.hint_mc();
	this.instance.setTransform(382,-260,0.868,0.867);

	this.indicator_mc = new lib.indicator_mc();
	this.indicator_mc.setTransform(382,-160);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.indicator_mc},{t:this.instance}]}).to({state:[{t:this.indicator_mc},{t:this.instance}]},1).to({state:[{t:this.indicator_mc},{t:this.instance}]},1).to({state:[{t:this.indicator_mc},{t:this.instance}]},1).to({state:[{t:this.indicator_mc},{t:this.instance}]},1).to({state:[{t:this.indicator_mc},{t:this.instance}]},1).to({state:[{t:this.indicator_mc},{t:this.instance}]},1).to({state:[{t:this.indicator_mc},{t:this.instance}]},1).to({state:[{t:this.indicator_mc},{t:this.instance}]},1).to({state:[{t:this.indicator_mc},{t:this.instance}]},1).to({state:[{t:this.indicator_mc},{t:this.instance}]},1).to({state:[{t:this.indicator_mc},{t:this.instance}]},1).to({state:[{t:this.indicator_mc},{t:this.instance}]},1).to({state:[{t:this.indicator_mc},{t:this.instance}]},1).to({state:[{t:this.indicator_mc},{t:this.instance}]},1).to({state:[{t:this.indicator_mc},{t:this.instance}]},1).to({state:[{t:this.indicator_mc},{t:this.instance}]},1).wait(1));

	// objects
	this.object_1 = new lib.object_1_6_mc();
	this.object_1.setTransform(713,140);

	this.object_3 = new lib.object_3_6_mc();
	this.object_3.setTransform(88,349);

	this.object_5 = new lib.object_5_6_mc();
	this.object_5.setTransform(713,452);

	this.object_7 = new lib.object_7_6_mc();
	this.object_7.setTransform(88,456);

	this.object_10 = new lib.object_10_6_mc();
	this.object_10.setTransform(59,188);

	this.object_12 = new lib.object_12_6_mc();
	this.object_12.setTransform(118,189);

	this.object_14 = new lib.object_14_6_mc();
	this.object_14.setTransform(714,297);

	this.object_16 = new lib.object_16_6_mc();
	this.object_16.setTransform(117,187);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.object_1}]}).to({state:[]},1).to({state:[{t:this.object_3}]},1).to({state:[]},1).to({state:[{t:this.object_5}]},1).to({state:[]},1).to({state:[{t:this.object_7}]},1).to({state:[]},1).to({state:[{t:this.object_10}]},2).to({state:[]},1).to({state:[{t:this.object_12}]},1).to({state:[]},1).to({state:[{t:this.object_14}]},1).to({state:[]},1).to({state:[{t:this.object_16}]},1).to({state:[]},1).wait(1));

	// objects
	this.subject_1 = new lib.animation6_2();
	this.subject_1.setTransform(361.5,300);

	this.subject_2 = new lib.animation6_4();
	this.subject_2.setTransform(361.5,300);

	this.subject_3 = new lib.animation6_6();
	this.subject_3.setTransform(361.5,300);

	this.subject_4 = new lib.animation6_8();
	this.subject_4.setTransform(361.5,300);

	this.subject_5 = new lib.animation6_10();
	this.subject_5.setTransform(361.5,300);

	this.subject_6 = new lib.animation6_12();
	this.subject_6.setTransform(361.5,300);

	this.subject_7 = new lib.animation6_14();
	this.subject_7.setTransform(361.5,300);

	this.subject_8 = new lib.animation6_16();
	this.subject_8.setTransform(361.5,300);

	this.subject_9 = new lib.animation6_18();
	this.subject_9.setTransform(361.5,300);

	this.subject_10 = new lib.animation6_20();
	this.subject_10.setTransform(361.5,300);

	this.subject_11 = new lib.animation6_22();
	this.subject_11.setTransform(361.5,300);

	this.subject_12 = new lib.animation6_24();
	this.subject_12.setTransform(361.5,300);

	this.subject_13 = new lib.animation6_26();
	this.subject_13.setTransform(361.5,300);

	this.subject_14 = new lib.animation6_28();
	this.subject_14.setTransform(361.5,300);

	this.subject_15 = new lib.animation6_30();
	this.subject_15.setTransform(361.5,300);

	this.subject_16 = new lib.animation6_32();
	this.subject_16.setTransform(361.5,300);

	this.subject_17 = new lib.animation6_34();
	this.subject_17.setTransform(361.5,300);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.subject_1}]}).to({state:[{t:this.subject_2}]},1).to({state:[{t:this.subject_3}]},1).to({state:[{t:this.subject_4}]},1).to({state:[{t:this.subject_5}]},1).to({state:[{t:this.subject_6}]},1).to({state:[{t:this.subject_7}]},1).to({state:[{t:this.subject_8}]},1).to({state:[{t:this.subject_9}]},1).to({state:[{t:this.subject_10}]},1).to({state:[{t:this.subject_11}]},1).to({state:[{t:this.subject_12}]},1).to({state:[{t:this.subject_13}]},1).to({state:[{t:this.subject_14}]},1).to({state:[{t:this.subject_15}]},1).to({state:[{t:this.subject_16}]},1).to({state:[{t:this.subject_17}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-329.4,1123,994.1);
p.frameBounds = [rect, new cjs.Rectangle(-200,-329.4,1123,956.9), new cjs.Rectangle(-200,-329.4,1123,929.4), new cjs.Rectangle(-200,-329.4,1123,941.4), rect=new cjs.Rectangle(-200,-329.4,1123,929.4), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.quest_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// pointers
	this.pointer_2 = new lib.pointer_mc();
	this.pointer_2.setTransform(460,-80);

	this.pointer_1 = new lib.pointer_mc();
	this.pointer_1.setTransform(130,465,1,1,0,-45,135);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.pointer_1,p:{skewX:-45,skewY:135,x:130,y:465}},{t:this.pointer_2}]}).to({state:[{t:this.pointer_1,p:{skewX:0,skewY:0,x:340,y:-80}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewX:0,skewY:0,x:340,y:-80}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewX:-45,skewY:135,x:92,y:354}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewX:0,skewY:0,x:340,y:-80}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewX:17.2,skewY:-162.8,x:77,y:200}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewX:0,skewY:0,x:340,y:-80}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewX:0,skewY:180,x:135,y:200}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewX:0,skewY:0,x:340,y:-80}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewX:0,skewY:0,x:340,y:-80}},{t:this.pointer_2}]},1).wait(1));

	// arrows
	this.object_3 = new lib.arrow_22_mc();
	this.object_3.setTransform(500.1,270.8,0.723,0.723,0,90,-90,-1.1,-0.1);

	this.object_7 = new lib.arrow_23_mc();
	this.object_7.setTransform(249.7,265.6,0.736,0.736,-51.5,0,0,-0.9,0.1);

	this.object_9 = new lib.arrow_24_mc();
	this.object_9.setTransform(359.6,95.7,0.797,0.797,-50.3,0,0,-1,0.1);

	this.object_10 = new lib.arrow_25_mc();
	this.object_10.setTransform(399.3,379.9,0.736,0.736,0,-168.2,11.8,-1,-0.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.object_3}]},2).to({state:[]},1).to({state:[{t:this.object_7}]},3).to({state:[]},1).to({state:[{t:this.object_9}]},1).to({state:[{t:this.object_10}]},1).wait(1));

	// indicator
	this.instance = new lib.hint_mc();
	this.instance.setTransform(382,-260,0.868,0.867);

	this.indicator_mc = new lib.indicator_mc();
	this.indicator_mc.setTransform(382,-160);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]}).to({state:[{t:this.indicator_mc,p:{x:360,y:40}},{t:this.instance,p:{scaleX:0.694,scaleY:0.694,x:360,y:130}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:400,y:40}},{t:this.instance,p:{scaleX:0.694,scaleY:0.694,x:400,y:130}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).wait(1));

	// objects
	this.object_1 = new lib.object_1_5_mc();
	this.object_1.setTransform(91,457);

	this.object_2 = new lib.object_2_5_mc();
	this.object_2.setTransform(370,270);

	this.object_4 = new lib.object_4_5_mc();
	this.object_4.setTransform(92,348);

	this.object_5 = new lib.object_5_5_mc();
	this.object_5.setTransform(400,260);

	this.object_6 = new lib.object_6_5_mc();
	this.object_6.setTransform(59,188);

	this.object_8 = new lib.object_8_5_mc();
	this.object_8.setTransform(118,186);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.object_1}]}).to({state:[{t:this.object_2}]},1).to({state:[]},1).to({state:[{t:this.object_4}]},1).to({state:[{t:this.object_5}]},1).to({state:[{t:this.object_6}]},1).to({state:[]},1).to({state:[{t:this.object_8}]},1).to({state:[]},1).wait(2));

	// objects
	this.subject_1 = new lib.animation5_2();
	this.subject_1.setTransform(361.5,300);

	this.subject_2 = new lib.animation5_3();
	this.subject_2.setTransform(361.5,300);

	this.subject_3 = new lib.animation5_5();
	this.subject_3.setTransform(361.5,300);

	this.subject_4 = new lib.animation5_7();
	this.subject_4.setTransform(361.5,300);

	this.subject_5 = new lib.animation5_8();
	this.subject_5.setTransform(361.5,300);

	this.subject_6 = new lib.animation5_10();
	this.subject_6.setTransform(361.5,300);

	this.subject_7 = new lib.animation5_12();
	this.subject_7.setTransform(361.5,300);

	this.subject_8 = new lib.animation5_14();
	this.subject_8.setTransform(361.5,300);

	this.subject_9 = new lib.animation5_16();
	this.subject_9.setTransform(361.5,300);

	this.subject_10 = new lib.animation5_18();
	this.subject_10.setTransform(361.5,300);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.subject_1}]}).to({state:[{t:this.subject_2}]},1).to({state:[{t:this.subject_3}]},1).to({state:[{t:this.subject_4}]},1).to({state:[{t:this.subject_5}]},1).to({state:[{t:this.subject_6}]},1).to({state:[{t:this.subject_7}]},1).to({state:[{t:this.subject_8}]},1).to({state:[{t:this.subject_9}]},1).to({state:[{t:this.subject_10}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-329.4,1123,929.4);
p.frameBounds = [rect, new cjs.Rectangle(-200,-139,1123,739), rect=new cjs.Rectangle(-200,-329.4,1123,929.4), rect, new cjs.Rectangle(-200,-139,1123,739), rect=new cjs.Rectangle(-200,-329.4,1123,929.4), rect, rect, rect, rect];


(lib.quest_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// pointers
	this.pointer_2 = new lib.pointer_mc();
	this.pointer_2.setTransform(460,-80);

	this.pointer_1 = new lib.pointer_mc();
	this.pointer_1.setTransform(138,425,1,1,0,-45,135);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.pointer_1,p:{skewX:-45,skewY:135,x:138,y:425,rotation:0}},{t:this.pointer_2}]}).to({state:[{t:this.pointer_1,p:{skewX:0,skewY:0,x:340,y:-80,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewX:0,skewY:0,x:680,y:390,rotation:45}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewX:0,skewY:0,x:340,y:-80,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewX:0,skewY:0,x:680,y:230,rotation:19}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewX:0,skewY:0,x:340,y:-80,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewX:12,skewY:-168,x:75,y:210,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewX:0,skewY:0,x:340,y:-80,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewX:0,skewY:180,x:130,y:220,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewX:0,skewY:0,x:340,y:-80,rotation:0}},{t:this.pointer_2}]},1).wait(1));

	// arrows
	this.object_4 = new lib.arrow_18_mc();
	this.object_4.setTransform(398.8,454.3,0.814,0.813,0,0,0,-1.5,-0.9);

	this.object_6 = new lib.arrow_19_mc();
	this.object_6.setTransform(269.9,307.7,0.736,0.736,-61.7,0,0,-0.9,0.2);

	this.object_8 = new lib.arrow_20_mc();
	this.object_8.setTransform(324.6,95.6,0.736,0.736,-46.8,0,0,-1,0.1);

	this.object_10 = new lib.arrow_21_mc();
	this.object_10.setTransform(479.4,90.1,0.736,0.736,1.8,0,0,-0.9,0.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.object_4}]},3).to({state:[]},1).to({state:[{t:this.object_6}]},1).to({state:[]},1).to({state:[{t:this.object_8}]},1).to({state:[]},1).to({state:[{t:this.object_10}]},1).wait(1));

	// indicator
	this.instance = new lib.hint_mc();
	this.instance.setTransform(382,-260,0.868,0.867);

	this.indicator_mc = new lib.indicator_mc();
	this.indicator_mc.setTransform(382,-160);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]}).to({state:[{t:this.indicator_mc,p:{x:390,y:210}},{t:this.instance,p:{scaleX:0.694,scaleY:0.694,x:390,y:300}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).wait(1));

	// objects
	this.object_1 = new lib.object_1_4_mc();
	this.object_1.setTransform(88,425);

	this.object_2 = new lib.object_2_4_mc();
	this.object_2.setTransform(400,440);

	this.object_3 = new lib.object_3_4_mc();
	this.object_3.setTransform(712,388);

	this.object_5 = new lib.object_5_4_mc();
	this.object_5.setTransform(713,207);

	this.object_7 = new lib.object_7_4_mc();
	this.object_7.setTransform(60,210);

	this.object_9 = new lib.object_9_4_mc();
	this.object_9.setTransform(117,211);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.object_1}]}).to({state:[{t:this.object_2}]},1).to({state:[{t:this.object_3}]},1).to({state:[]},1).to({state:[{t:this.object_5}]},1).to({state:[]},1).to({state:[{t:this.object_7}]},1).to({state:[]},1).to({state:[{t:this.object_9}]},1).to({state:[]},1).wait(1));

	// objects
	this.subject_1 = new lib.animation4_2();
	this.subject_1.setTransform(361.5,300);

	this.subject_2 = new lib.animation4_3();
	this.subject_2.setTransform(361.5,300);

	this.subject_3 = new lib.animation4_5();
	this.subject_3.setTransform(361.5,300);

	this.subject_4 = new lib.animation4_7();
	this.subject_4.setTransform(361.5,300);

	this.subject_5 = new lib.animation4_9();
	this.subject_5.setTransform(361.5,300);

	this.subject_6 = new lib.animation4_11();
	this.subject_6.setTransform(361.5,300);

	this.subject_7 = new lib.animation4_13();
	this.subject_7.setTransform(361.5,300);

	this.subject_8 = new lib.animation4_15();
	this.subject_8.setTransform(361.5,300);

	this.subject_9 = new lib.animation4_17();
	this.subject_9.setTransform(361.5,300);

	this.subject_10 = new lib.animation4_19();
	this.subject_10.setTransform(361.5,300);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.subject_1}]}).to({state:[{t:this.subject_2}]},1).to({state:[{t:this.subject_3}]},1).to({state:[{t:this.subject_4}]},1).to({state:[{t:this.subject_5}]},1).to({state:[{t:this.subject_6}]},1).to({state:[{t:this.subject_7}]},1).to({state:[{t:this.subject_8}]},1).to({state:[{t:this.subject_9}]},1).to({state:[{t:this.subject_10}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-329.4,1123,929.4);
p.frameBounds = [rect, new cjs.Rectangle(-200,-139,1123,749), new cjs.Rectangle(-200,-329.4,1123,929.4), new cjs.Rectangle(-200,-329.4,1123,943.3), rect=new cjs.Rectangle(-200,-329.4,1123,930.8), rect, rect, rect, rect, rect];


(lib.quest_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// pointers
	this.pointer_2 = new lib.pointer_mc();
	this.pointer_2.setTransform(460,-80);

	this.pointer_1 = new lib.pointer_mc();
	this.pointer_1.setTransform(685,165,1,1,-12.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.pointer_1,p:{rotation:-12.4,x:685,y:165,skewX:0,skewY:0}},{t:this.pointer_2}]}).to({state:[{t:this.pointer_1,p:{rotation:0,x:340,y:-80,skewX:0,skewY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:120,y:475,skewX:-45,skewY:135}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:340,y:-80,skewX:0,skewY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:144,y:355,skewX:-32.7,skewY:147.3}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:340,y:-80,skewX:0,skewY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:75,y:200,skewX:14.5,skewY:-165.5}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:340,y:-80,skewX:0,skewY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:135,y:200,skewX:0,skewY:180}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:340,y:-80,skewX:0,skewY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:655,y:300,skewX:0,skewY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:340,y:-80,skewX:0,skewY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:710,y:315,skewX:0,skewY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:340,y:-80,skewX:0,skewY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:45,x:685,y:450,skewX:0,skewY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:340,y:-80,skewX:0,skewY:0}},{t:this.pointer_2}]},1).wait(1));

	// arrows
	this.object_8 = new lib.arrow_13_mc();
	this.object_8.setTransform(275.4,354.7,0.798,0.797,0,-156.5,23.5,-0.9,0.1);

	this.object_10 = new lib.arrow_14_mc();
	this.object_10.setTransform(494.2,360.3,0.798,0.797,0,166.7,-13.3,-1,-0.1);

	this.object_12 = new lib.arrow_15_mc();
	this.object_12.setTransform(284.4,359.8,0.736,0.736,0,-159.3,20.7,-0.9,-0.1);

	this.object_14 = new lib.arrow_16_mc();
	this.object_14.setTransform(294.7,260.5,0.736,0.736,-51.8,0,0,-0.8,0.1);

	this.object_16 = new lib.arrow_17_mc();
	this.object_16.setTransform(405.5,296,1,1,0,0,0,-1.5,-1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.object_8}]},7).to({state:[]},1).to({state:[{t:this.object_10}]},1).to({state:[]},1).to({state:[{t:this.object_12}]},1).to({state:[]},1).to({state:[{t:this.object_14}]},1).to({state:[]},1).to({state:[{t:this.object_16}]},1).wait(1));

	// indicator
	this.instance = new lib.hint_mc();
	this.instance.setTransform(382,-260,0.868,0.867);

	this.indicator_mc = new lib.indicator_mc();
	this.indicator_mc.setTransform(382,-160);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260,regX:0}}]}).to({state:[{t:this.indicator_mc,p:{x:400,y:240}},{t:this.instance,p:{scaleX:0.694,scaleY:0.694,x:400,y:330,regX:0}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260,regX:0}}]},1).to({state:[{t:this.indicator_mc,p:{x:390,y:40}},{t:this.instance,p:{scaleX:0.781,scaleY:0.781,x:390.1,y:150,regX:0.1}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260,regX:0}}]},1).to({state:[{t:this.indicator_mc,p:{x:380,y:40}},{t:this.instance,p:{scaleX:0.694,scaleY:0.694,x:380,y:140,regX:0}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260,regX:0}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260,regX:0}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260,regX:0}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260,regX:0}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260,regX:0}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260,regX:0}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260,regX:0}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260,regX:0}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260,regX:0}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260,regX:0}}]},1).wait(1));

	// objects
	this.object_1 = new lib.object_1_3_mc();
	this.object_1.setTransform(717,138);

	this.object_2 = new lib.object_2_3_mc();
	this.object_2.setTransform(400,450);

	this.object_3 = new lib.object_3_3_mc();
	this.object_3.setTransform(88,458);

	this.object_4 = new lib.object_4_3_mc();
	this.object_4.setTransform(400,300);

	this.object_5 = new lib.object_5_3_mc();
	this.object_5.setTransform(88,346);

	this.object_6 = new lib.object_6_3_mc();
	this.object_6.setTransform(400,370);

	this.object_7 = new lib.object_7_3_mc();
	this.object_7.setTransform(57,186);

	this.object_9 = new lib.object_9_3_mc();
	this.object_9.setTransform(118,188);

	this.object_11 = new lib.object_11_3_mc();
	this.object_11.setTransform(671,295);

	this.object_13 = new lib.object_13_3_mc();
	this.object_13.setTransform(743,294);

	this.object_15 = new lib.object_15_3_mc();
	this.object_15.setTransform(712,451);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.object_1}]}).to({state:[{t:this.object_2}]},1).to({state:[{t:this.object_3}]},1).to({state:[{t:this.object_4}]},1).to({state:[{t:this.object_5}]},1).to({state:[{t:this.object_6}]},1).to({state:[{t:this.object_7}]},1).to({state:[]},1).to({state:[{t:this.object_9}]},1).to({state:[]},1).to({state:[{t:this.object_11}]},1).to({state:[]},1).to({state:[{t:this.object_13}]},1).to({state:[]},1).to({state:[{t:this.object_15}]},1).to({state:[]},1).wait(1));

	// objects
	this.subject_1 = new lib.animation3_2();
	this.subject_1.setTransform(361.5,300);

	this.subject_2 = new lib.animation3_3();
	this.subject_2.setTransform(361.5,300);

	this.subject_3 = new lib.animation3_5();
	this.subject_3.setTransform(361.5,300);

	this.subject_4 = new lib.animation3_6();
	this.subject_4.setTransform(361.5,300);

	this.subject_5 = new lib.animation3_8();
	this.subject_5.setTransform(361.5,300);

	this.subject_6 = new lib.animation3_9();
	this.subject_6.setTransform(361.5,300);

	this.subject_7 = new lib.animation3_11();
	this.subject_7.setTransform(361.5,300);

	this.subject_8 = new lib.animation3_13();
	this.subject_8.setTransform(361.5,300);

	this.subject_9 = new lib.animation3_15();
	this.subject_9.setTransform(361.5,300);

	this.subject_10 = new lib.animation3_17();
	this.subject_10.setTransform(361.5,300);

	this.subject_11 = new lib.animation3_19();
	this.subject_11.setTransform(361.5,300);

	this.subject_12 = new lib.animation3_21();
	this.subject_12.setTransform(361.5,300);

	this.subject_13 = new lib.animation3_23();
	this.subject_13.setTransform(361.5,300);

	this.subject_14 = new lib.animation3_25();
	this.subject_14.setTransform(361.5,300);

	this.subject_15 = new lib.animation3_27();
	this.subject_15.setTransform(361.5,300);

	this.subject_16 = new lib.animation3_29();
	this.subject_16.setTransform(361.5,300);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.subject_1}]}).to({state:[{t:this.subject_2}]},1).to({state:[{t:this.subject_3}]},1).to({state:[{t:this.subject_4}]},1).to({state:[{t:this.subject_5}]},1).to({state:[{t:this.subject_6}]},1).to({state:[{t:this.subject_7}]},1).to({state:[{t:this.subject_8}]},1).to({state:[{t:this.subject_9}]},1).to({state:[{t:this.subject_10}]},1).to({state:[{t:this.subject_11}]},1).to({state:[{t:this.subject_12}]},1).to({state:[{t:this.subject_13}]},1).to({state:[{t:this.subject_14}]},1).to({state:[{t:this.subject_15}]},1).to({state:[{t:this.subject_16}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-329.4,1123,994.1);
p.frameBounds = [rect, new cjs.Rectangle(-200,-139,1123,764), new cjs.Rectangle(-200,-329.4,1123,929.4), new cjs.Rectangle(-200,-139,1123,739), new cjs.Rectangle(-200,-329.4,1123,929.4), new cjs.Rectangle(-200,-139,1123,779), new cjs.Rectangle(-200,-329.4,1123,929.8), new cjs.Rectangle(-200,-329.4,1123,943.8), new cjs.Rectangle(-200,-329.4,1123,929.8), new cjs.Rectangle(-200,-329.4,1123,936.1), rect=new cjs.Rectangle(-200,-329.4,1123,929.8), rect, rect, rect, rect, new cjs.Rectangle(-200,-329.4,1123,943.3)];


(lib.quest_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// pointers
	this.pointer_2 = new lib.pointer_mc();
	this.pointer_2.setTransform(460,-80);

	this.pointer_1 = new lib.pointer_mc();
	this.pointer_1.setTransform(68,205,1,1,0,-17,163);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.pointer_1,p:{skewX:-17,skewY:163,x:68,y:205,rotation:0}},{t:this.pointer_2}]}).to({state:[{t:this.pointer_1,p:{skewX:0,skewY:0,x:340,y:-80,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewX:0,skewY:180,x:125,y:200,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewX:0,skewY:0,x:340,y:-80,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewX:-69.7,skewY:110.3,x:84,y:358,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewX:0,skewY:0,x:340,y:-80,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewX:-45,skewY:135,x:67,y:473,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewX:0,skewY:0,x:340,y:-80,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewX:0,skewY:0,x:658,y:215,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewX:0,skewY:0,x:340,y:-80,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewX:0,skewY:0,x:708,y:234,rotation:21.7}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewX:0,skewY:0,x:340,y:-80,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewX:0,skewY:0,x:685,y:427,rotation:45}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewX:0,skewY:0,x:340,y:-80,rotation:0}},{t:this.pointer_2}]},1).wait(1));

	// arrows
	this.object_2 = new lib.arrow_9_mc();
	this.object_2.setTransform(259.5,120.7,0.859,0.859,-46.2,0,0,-1,0.1);

	this.object_4 = new lib.arrow_10_mc();
	this.object_4.setTransform(524.4,97.8,0.798,0.797,18.3,0,0,-0.8,0);

	this.object_12 = new lib.arrow_11_mc();
	this.object_12.setTransform(284.7,285.7,0.797,0.797,-60.5,0,0,4.5,-3);

	this.object_14 = new lib.arrow_12_mc();
	this.object_14.setTransform(418.7,344.1,0.881,0.881,0,0,0,-1.5,-1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.object_2}]},1).to({state:[]},1).to({state:[{t:this.object_4}]},1).to({state:[]},1).to({state:[{t:this.object_12}]},7).to({state:[]},1).to({state:[{t:this.object_14}]},1).wait(1));

	// indicator
	this.instance = new lib.hint_mc();
	this.instance.setTransform(382,-260,0.868,0.867);

	this.indicator_mc = new lib.indicator_mc();
	this.indicator_mc.setTransform(382,-160);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]}).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:380,y:80}},{t:this.instance,p:{scaleX:0.694,scaleY:0.694,x:380,y:180}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:380,y:40}},{t:this.instance,p:{scaleX:0.694,scaleY:0.694,x:380,y:140}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:390,y:40}},{t:this.instance,p:{scaleX:0.694,scaleY:0.694,x:390,y:130}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).wait(1));

	// objects
	this.object_1 = new lib.object_1_2_mc();
	this.object_1.setTransform(59,186);

	this.object_3 = new lib.object_3_2_mc();
	this.object_3.setTransform(116,186);

	this.object_5 = new lib.object_5_2_mc();
	this.object_5.setTransform(89,345);

	this.object_6 = new lib.object_6_2_mc();
	this.object_6.setTransform(400,285);

	this.object_7 = new lib.object_7_2_mc();
	this.object_7.setTransform(87,452);

	this.object_8 = new lib.object_8_2_mc();
	this.object_8.setTransform(400,290);

	this.object_9 = new lib.object_9_2_mc();
	this.object_9.setTransform(671,206);

	this.object_10 = new lib.object_10_2_mc();
	this.object_10.setTransform(400,300);

	this.object_11 = new lib.object_11_2_mc();
	this.object_11.setTransform(742,212);

	this.object_13 = new lib.object_13_2_mc();
	this.object_13.setTransform(711,422);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.object_1}]}).to({state:[]},1).to({state:[{t:this.object_3}]},1).to({state:[]},1).to({state:[{t:this.object_5}]},1).to({state:[{t:this.object_6}]},1).to({state:[{t:this.object_7}]},1).to({state:[{t:this.object_8}]},1).to({state:[{t:this.object_9}]},1).to({state:[{t:this.object_10}]},1).to({state:[{t:this.object_11}]},1).to({state:[]},1).to({state:[{t:this.object_13}]},1).to({state:[]},1).wait(1));

	// objects
	this.subject_1 = new lib.animation2_2();
	this.subject_1.setTransform(361.5,300);

	this.subject_2 = new lib.animation2_4();
	this.subject_2.setTransform(361.5,300);

	this.subject_3 = new lib.animation2_6();
	this.subject_3.setTransform(361.5,300);

	this.subject_4 = new lib.animation2_8();
	this.subject_4.setTransform(361.5,300);

	this.subject_5 = new lib.animation2_10();
	this.subject_5.setTransform(361.5,300);

	this.subject_6 = new lib.animation2_11();
	this.subject_6.setTransform(361.5,300);

	this.subject_7 = new lib.animation2_13();
	this.subject_7.setTransform(361.5,300);

	this.subject_8 = new lib.animation2_14();
	this.subject_8.setTransform(361.5,300);

	this.subject_9 = new lib.animation2_16();
	this.subject_9.setTransform(361.5,300);

	this.subject_10 = new lib.animation2_17();
	this.subject_10.setTransform(361.5,300);

	this.subject_11 = new lib.animation2_19();
	this.subject_11.setTransform(361.5,300);

	this.subject_12 = new lib.animation2_21();
	this.subject_12.setTransform(361.5,300);

	this.subject_13 = new lib.animation2_23();
	this.subject_13.setTransform(361.5,300);

	this.subject_14 = new lib.animation2_25();
	this.subject_14.setTransform(361.5,300);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.subject_1}]}).to({state:[{t:this.subject_2}]},1).to({state:[{t:this.subject_3}]},1).to({state:[{t:this.subject_4}]},1).to({state:[{t:this.subject_5}]},1).to({state:[{t:this.subject_6}]},1).to({state:[{t:this.subject_7}]},1).to({state:[{t:this.subject_8}]},1).to({state:[{t:this.subject_9}]},1).to({state:[{t:this.subject_10}]},1).to({state:[{t:this.subject_11}]},1).to({state:[{t:this.subject_12}]},1).to({state:[{t:this.subject_13}]},1).to({state:[{t:this.subject_14}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-329.4,1123,929.4);
p.frameBounds = [rect, rect, rect, rect, rect, new cjs.Rectangle(-200,-139,1123,739), new cjs.Rectangle(-200,-329.4,1123,929.4), new cjs.Rectangle(-200,-139,1123,739), new cjs.Rectangle(-200,-329.4,1123,929.4), new cjs.Rectangle(-200,-139,1123,739), rect=new cjs.Rectangle(-200,-329.4,1123,929.4), rect, rect, new cjs.Rectangle(-200,-329.4,1123,943.3)];


(lib.quest_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// pointers
	this.pointer_2 = new lib.pointer_mc();
	this.pointer_2.setTransform(460,-80);

	this.pointer_1 = new lib.pointer_mc();
	this.pointer_1.setTransform(75,202,1,1,0,-24.7,155.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.pointer_1,p:{skewX:-24.7,skewY:155.3,x:75,y:202,rotation:0}},{t:this.pointer_2}]}).to({state:[{t:this.pointer_1,p:{skewX:0,skewY:0,x:340,y:-80,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewX:0,skewY:180,x:132,y:200,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewX:0,skewY:0,x:340,y:-80,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewX:-45,skewY:135,x:116,y:478,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewX:0,skewY:0,x:340,y:-80,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewX:0,skewY:0,x:659,y:341,rotation:45}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewX:-21.5,skewY:158.5,x:70,y:205,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewX:0,skewY:0,x:340,y:-80,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewX:0,skewY:180,x:132,y:200,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewX:0,skewY:0,x:340,y:-80,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewX:0,skewY:0,x:666,y:195,rotation:17.7}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewX:0,skewY:0,x:340,y:-80,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewX:-45,skewY:135,x:69,y:364,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewX:0,skewY:0,x:340,y:-80,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewX:0,skewY:0,x:720,y:195,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewX:0,skewY:0,x:340,y:-80,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewX:0,skewY:0,x:695,y:475,rotation:45}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewX:0,skewY:0,x:340,y:-80,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewX:0,skewY:0,x:715,y:350,rotation:19}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewX:0,skewY:0,x:340,y:-80,rotation:0}},{t:this.pointer_2}]},1).wait(1));

	// arrows
	this.object_2 = new lib.arrow_1_mc();
	this.object_2.setTransform(343.5,100.6,0.798,0.797,-45,0,0,-1.9,-0.9);

	this.object_4 = new lib.arrow_2_mc();
	this.object_4.setTransform(519.3,119.8,0.859,0.859,17.1,0,0,-0.9,0);

	this.object_9 = new lib.arrow_3_mc();
	this.object_9.setTransform(578.8,214.1,0.881,0.881,0,0,0,-1.4,-1);

	this.object_11 = new lib.arrow_4_mc();
	this.object_11.setTransform(583.5,209,1,1,0,0,0,-1.5,-1);

	this.object_13 = new lib.arrow_5_mc();
	this.object_13.setTransform(579.5,209,1,1,0,0,0,-1.5,-1);

	this.object_17 = new lib.arrow_6_mc();
	this.object_17.setTransform(269.6,354.7,0.736,0.736,0,-132.3,47.7,-0.7,-0.1);

	this.object_19 = new lib.arrow_7_mc();
	this.object_19.setTransform(381.6,305.1,0.949,0.949,0,0,0,-1.5,-1);

	this.object_21 = new lib.arrow_8_mc();
	this.object_21.setTransform(294.6,295.8,0.859,0.859,-55.4,0,0,-1,0.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.object_2}]},1).to({state:[]},1).to({state:[{t:this.object_4}]},1).to({state:[]},1).to({state:[{t:this.object_9}]},4).to({state:[]},1).to({state:[{t:this.object_11}]},1).to({state:[]},1).to({state:[{t:this.object_13}]},1).to({state:[]},1).to({state:[{t:this.object_17}]},3).to({state:[]},1).to({state:[{t:this.object_19}]},1).to({state:[]},1).to({state:[{t:this.object_21}]},1).wait(1));

	// indicator
	this.instance = new lib.hint_mc();
	this.instance.setTransform(382,-260,0.868,0.867);

	this.indicator_mc = new lib.indicator_mc();
	this.indicator_mc.setTransform(382,-160);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]}).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:380,y:160}},{t:this.instance,p:{scaleX:0.694,scaleY:0.694,x:380,y:70}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:390,y:160}},{t:this.instance,p:{scaleX:0.694,scaleY:0.694,x:390,y:260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).wait(1));

	// objects
	this.object_1 = new lib.object_1_1_mc();
	this.object_1.setTransform(57,186);

	this.object_3 = new lib.object_3_1_mc();
	this.object_3.setTransform(118,187);

	this.object_5 = new lib.object_5_1_mc();
	this.object_5.setTransform(89,462);

	this.object_6 = new lib.object_6_1_mc();
	this.object_6.setTransform(400,300);

	this.object_7 = new lib.object_7_1_mc();
	this.object_7.setTransform(674,353);

	this.object_8 = new lib.object_8_1_mc();
	this.object_8.setTransform(59,186);

	this.object_10 = new lib.object_10_1_mc();
	this.object_10.setTransform(117,186);

	this.object_12 = new lib.object_12_1_mc();
	this.object_12.setTransform(678,185);

	this.object_14 = new lib.object_14_1_mc();
	this.object_14.setTransform(88,349);

	this.object_15 = new lib.object_15_1_mc();
	this.object_15.setTransform(400,340);

	this.object_16 = new lib.object_16_1_mc();
	this.object_16.setTransform(736,186);

	this.object_18 = new lib.object_18_1_mc();
	this.object_18.setTransform(710,455);

	this.object_20 = new lib.object_20_1_mc();
	this.object_20.setTransform(751,332);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.object_1}]}).to({state:[]},1).to({state:[{t:this.object_3}]},1).to({state:[]},1).to({state:[{t:this.object_5}]},1).to({state:[{t:this.object_6}]},1).to({state:[{t:this.object_7}]},1).to({state:[{t:this.object_8}]},1).to({state:[]},1).to({state:[{t:this.object_10}]},1).to({state:[]},1).to({state:[{t:this.object_12}]},1).to({state:[]},1).to({state:[{t:this.object_14}]},1).to({state:[{t:this.object_15}]},1).to({state:[{t:this.object_16}]},1).to({state:[]},1).to({state:[{t:this.object_18}]},1).to({state:[]},1).to({state:[{t:this.object_20}]},1).to({state:[]},1).wait(1));

	// objects
	this.subject_1 = new lib.animation1_2();
	this.subject_1.setTransform(361.5,300);

	this.subject_2 = new lib.animation1_4();
	this.subject_2.setTransform(361.5,300);

	this.subject_3 = new lib.animation1_6();
	this.subject_3.setTransform(361.5,300);

	this.subject_4 = new lib.animation1_8();
	this.subject_4.setTransform(361.5,300);

	this.subject_5 = new lib.animation1_10();
	this.subject_5.setTransform(361.5,300);

	this.subject_6 = new lib.animation1_11();
	this.subject_6.setTransform(361.5,300);

	this.subject_7 = new lib.animation1_13();
	this.subject_7.setTransform(361.5,300);

	this.subject_8 = new lib.animation1_15();
	this.subject_8.setTransform(361.5,300);

	this.subject_9 = new lib.animation1_17();
	this.subject_9.setTransform(361.5,300);

	this.subject_10 = new lib.animation1_19();
	this.subject_10.setTransform(361.5,300);

	this.subject_11 = new lib.animation1_21();
	this.subject_11.setTransform(361.5,300);

	this.subject_12 = new lib.animation1_23();
	this.subject_12.setTransform(361.5,300);

	this.subject_13 = new lib.animation1_25();
	this.subject_13.setTransform(361.5,300);

	this.subject_14 = new lib.animation1_27();
	this.subject_14.setTransform(361.5,300);

	this.subject_15 = new lib.animation1_28();
	this.subject_15.setTransform(361.5,300);

	this.subject_16 = new lib.animation1_30();
	this.subject_16.setTransform(361.5,300);

	this.subject_17 = new lib.animation1_32();
	this.subject_17.setTransform(361.5,300);

	this.subject_18 = new lib.animation1_34();
	this.subject_18.setTransform(361.5,300);

	this.subject_19 = new lib.animation1_36();
	this.subject_19.setTransform(361.5,300);

	this.subject_20 = new lib.animation1_38();
	this.subject_20.setTransform(361.5,300);

	this.subject_21 = new lib.animation1_40();
	this.subject_21.setTransform(361.5,300);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.subject_1}]}).to({state:[{t:this.subject_2}]},1).to({state:[{t:this.subject_3}]},1).to({state:[{t:this.subject_4}]},1).to({state:[{t:this.subject_5}]},1).to({state:[{t:this.subject_6}]},1).to({state:[{t:this.subject_7}]},1).to({state:[{t:this.subject_8}]},1).to({state:[{t:this.subject_9}]},1).to({state:[{t:this.subject_10}]},1).to({state:[{t:this.subject_11}]},1).to({state:[{t:this.subject_12}]},1).to({state:[{t:this.subject_13}]},1).to({state:[{t:this.subject_14}]},1).to({state:[{t:this.subject_15}]},1).to({state:[{t:this.subject_16}]},1).to({state:[{t:this.subject_17}]},1).to({state:[{t:this.subject_18}]},1).to({state:[{t:this.subject_19}]},1).to({state:[{t:this.subject_20}]},1).to({state:[{t:this.subject_21}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-329.4,1123,929.4);
p.frameBounds = [rect, rect, rect, rect, rect, new cjs.Rectangle(-200,-139,1123,739), rect=new cjs.Rectangle(-200,-329.4,1123,929.4), rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-200,-139,1123,739), rect=new cjs.Rectangle(-200,-329.4,1123,929.4), rect, rect, new cjs.Rectangle(-200,-329.4,1123,943.3), rect=new cjs.Rectangle(-200,-329.4,1123,929.4), rect];


(lib.LocationScreen_7 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.moreGames_btn = new lib.more_games_btn();
	this.moreGames_btn.setTransform(400.1,900.1,0.875,0.875,0,0,0,0.1,0.1);
	new cjs.ButtonHelper(this.moreGames_btn, 0, 1, 2, false, new lib.more_games_btn(), 3);

	this.next_btn = new lib.next_btn();
	this.next_btn.setTransform(400.2,515.1,0.813,0.813,0,0,0,0.2,0.1);
	new cjs.ButtonHelper(this.next_btn, 0, 1, 2, false, new lib.next_btn(), 3);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(715,40,0.583,0.583);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(715.1,-39.9,0.583,0.583,0,0,0,0.1,0.1);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(110,-50);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.logo_btn},{t:this.fullScreen_mc},{t:this.sound_mc},{t:this.next_btn},{t:this.moreGames_btn}]}).wait(1));

	// body
	this.body_mc = new lib.quest_7_mc();
	this.body_mc.setTransform(400,300,1,1,0,0,0,400,300);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

	// bg
	this.instance = new lib.background_1_img();
	this.instance.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-262.6,-329.4,1262.7,1300.3);
p.frameBounds = [rect];


(lib.LocationScreen_6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.moreGames_btn = new lib.more_games_btn();
	this.moreGames_btn.setTransform(400.1,900.1,0.875,0.875,0,0,0,0.1,0.1);
	new cjs.ButtonHelper(this.moreGames_btn, 0, 1, 2, false, new lib.more_games_btn(), 3);

	this.next_btn = new lib.next_btn();
	this.next_btn.setTransform(400.2,515.1,0.813,0.813,0,0,0,0.2,0.1);
	new cjs.ButtonHelper(this.next_btn, 0, 1, 2, false, new lib.next_btn(), 3);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(715,40,0.583,0.583);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(715.1,-39.9,0.583,0.583,0,0,0,0.1,0.1);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(110,-50);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.logo_btn},{t:this.fullScreen_mc},{t:this.sound_mc},{t:this.next_btn},{t:this.moreGames_btn}]}).wait(1));

	// body
	this.body_mc = new lib.quest_6_mc();
	this.body_mc.setTransform(400,300,1,1,0,0,0,400,300);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

	// bg
	this.instance = new lib.background_1_img();
	this.instance.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-262.6,-329.4,1262.7,1300.3);
p.frameBounds = [rect];


(lib.LocationScreen_5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.moreGames_btn = new lib.more_games_btn();
	this.moreGames_btn.setTransform(400.1,900.1,0.875,0.875,0,0,0,0.1,0.1);
	new cjs.ButtonHelper(this.moreGames_btn, 0, 1, 2, false, new lib.more_games_btn(), 3);

	this.next_btn = new lib.next_btn();
	this.next_btn.setTransform(400.2,515.1,0.813,0.813,0,0,0,0.2,0.1);
	new cjs.ButtonHelper(this.next_btn, 0, 1, 2, false, new lib.next_btn(), 3);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(760,40,0.583,0.583);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(760.1,-39.9,0.583,0.583,0,0,0,0.1,0.1);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(110,-50);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.logo_btn},{t:this.fullScreen_mc},{t:this.sound_mc},{t:this.next_btn},{t:this.moreGames_btn}]}).wait(1));

	// body
	this.body_mc = new lib.quest_5_mc();
	this.body_mc.setTransform(400,300,1,1,0,0,0,400,300);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

	// bg
	this.instance = new lib.background_1_img();
	this.instance.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-262.6,-329.4,1262.7,1300.3);
p.frameBounds = [rect];


(lib.LocationScreen_4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.moreGames_btn = new lib.more_games_btn();
	this.moreGames_btn.setTransform(400.1,900.1,0.875,0.875,0,0,0,0.1,0.1);
	new cjs.ButtonHelper(this.moreGames_btn, 0, 1, 2, false, new lib.more_games_btn(), 3);

	this.next_btn = new lib.next_btn();
	this.next_btn.setTransform(400.2,515.1,0.813,0.813,0,0,0,0.2,0.1);
	new cjs.ButtonHelper(this.next_btn, 0, 1, 2, false, new lib.next_btn(), 3);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(715,40,0.583,0.583);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(715.1,-39.9,0.583,0.583,0,0,0,0.1,0.1);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(110,-50);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.logo_btn},{t:this.fullScreen_mc},{t:this.sound_mc},{t:this.next_btn},{t:this.moreGames_btn}]}).wait(1));

	// body
	this.body_mc = new lib.quest_4_mc();
	this.body_mc.setTransform(400,300,1,1,0,0,0,400,300);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

	// bg
	this.instance = new lib.background_1_img();
	this.instance.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-262.6,-329.4,1262.7,1300.3);
p.frameBounds = [rect];


(lib.LocationScreen_3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.moreGames_btn = new lib.more_games_btn();
	this.moreGames_btn.setTransform(400.1,900.1,0.875,0.875,0,0,0,0.1,0.1);
	new cjs.ButtonHelper(this.moreGames_btn, 0, 1, 2, false, new lib.more_games_btn(), 3);

	this.next_btn = new lib.next_btn();
	this.next_btn.setTransform(400.2,515.1,0.813,0.813,0,0,0,0.2,0.1);
	new cjs.ButtonHelper(this.next_btn, 0, 1, 2, false, new lib.next_btn(), 3);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(715,40,0.583,0.583);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(715.1,-39.9,0.583,0.583,0,0,0,0.1,0.1);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(110,-50);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.logo_btn},{t:this.fullScreen_mc},{t:this.sound_mc},{t:this.next_btn},{t:this.moreGames_btn}]}).wait(1));

	// body
	this.body_mc = new lib.quest_3_mc();
	this.body_mc.setTransform(400,300,1,1,0,0,0,400,300);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

	// bg
	this.instance = new lib.background_1_img();
	this.instance.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-262.6,-329.4,1262.7,1300.3);
p.frameBounds = [rect];


(lib.LocationScreen_2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.moreGames_btn = new lib.more_games_btn();
	this.moreGames_btn.setTransform(400.1,900.1,0.875,0.875,0,0,0,0.1,0.1);
	new cjs.ButtonHelper(this.moreGames_btn, 0, 1, 2, false, new lib.more_games_btn(), 3);

	this.next_btn = new lib.next_btn();
	this.next_btn.setTransform(400.2,515.1,0.813,0.813,0,0,0,0.2,0.1);
	new cjs.ButtonHelper(this.next_btn, 0, 1, 2, false, new lib.next_btn(), 3);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(715,40,0.583,0.583);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(715.1,-39.9,0.583,0.583,0,0,0,0.1,0.1);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(110,-50);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.logo_btn},{t:this.fullScreen_mc},{t:this.sound_mc},{t:this.next_btn},{t:this.moreGames_btn}]}).wait(1));

	// body
	this.body_mc = new lib.quest_2_mc();
	this.body_mc.setTransform(400,300,1,1,0,0,0,400,300);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

	// bg
	this.instance = new lib.background_1_img();
	this.instance.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-262.6,-329.4,1262.7,1300.3);
p.frameBounds = [rect];


(lib.LocationScreen_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.moreGames_btn = new lib.more_games_btn();
	this.moreGames_btn.setTransform(400.1,900.1,0.875,0.875,0,0,0,0.1,0.1);
	new cjs.ButtonHelper(this.moreGames_btn, 0, 1, 2, false, new lib.more_games_btn(), 3);

	this.next_btn = new lib.next_btn();
	this.next_btn.setTransform(400.2,515.1,0.813,0.813,0,0,0,0.2,0.1);
	new cjs.ButtonHelper(this.next_btn, 0, 1, 2, false, new lib.next_btn(), 3);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(715,40,0.583,0.583);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(715.1,-39.9,0.583,0.583,0,0,0,0.1,0.1);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(110,-50);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.logo_btn},{t:this.fullScreen_mc},{t:this.sound_mc},{t:this.next_btn},{t:this.moreGames_btn}]}).wait(1));

	// body
	this.body_mc = new lib.quest_1_mc();
	this.body_mc.setTransform(400,300,1,1,0,0,0,400,300);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

	// bg
	this.instance = new lib.background_1_img();
	this.instance.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-262.6,-329.4,1262.7,1300.3);
p.frameBounds = [rect];


(lib.storage_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(20));

	// storage
	this.text = new cjs.Text("storage", "64px 'Arial'", "#FF0000");
	this.text.lineHeight = 74;
	this.text.lineWidth = 252;
	this.text.setTransform(2,2);

	this.instance = new lib.PreloaderScreen();

	this.instance_1 = new lib.CopyrightScreen();

	this.instance_2 = new lib.WelcomeScreen();

	this.instance_3 = new lib.SelectionScreen();

	this.instance_4 = new lib.LocationScreen_1();

	this.instance_5 = new lib.LocationScreen_2();
	this.instance_5.setTransform(-1,-1,1,1,0,0,0,-1,-1);

	this.instance_6 = new lib.LocationScreen_3();
	this.instance_6.setTransform(-2,0,1,1,0,0,0,-2,0);

	this.instance_7 = new lib.LocationScreen_4();
	this.instance_7.setTransform(0.1,-1,1,1,0,0,0,0.1,-1);

	this.instance_8 = new lib.LocationScreen_5();
	this.instance_8.setTransform(-1,-1,1,1,0,0,0,-1,-1);

	this.instance_9 = new lib.LocationScreen_6();
	this.instance_9.setTransform(0.1,-2,1,1,0,0,0,0.1,-2);

	this.instance_10 = new lib.LocationScreen_7();

	this.instance_11 = new lib.RedirectScreen();

	this.instance_12 = new lib.ResultScreen();

	this.instance_13 = new lib.InstructionScreen();

	this.gravity_explosion_comp = new lib.GravityExplosionMC();
	this.gravity_explosion_comp.setTransform(345,50);

	this.instance_14 = new lib.TrackMove();
	this.instance_14.setTransform(270,50);

	this.instance_15 = new lib.Cursor();
	this.instance_15.setTransform(185,50);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(115.1,50,0.583,0.583,0,0,0,0.1,0);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(45.1,50,0.583,0.583,0,0,0,0.1,0);

	this.instance_16 = new lib.OrientationLockScreen();

	this.instance_17 = new lib.CurtainScreen();

	this.instance_18 = new lib.AntiBlockingAdsScreen();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.text}]}).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance_7}]},1).to({state:[{t:this.instance_8}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_10}]},1).to({state:[{t:this.instance_11}]},1).to({state:[{t:this.instance_12}]},1).to({state:[{t:this.instance_13}]},1).to({state:[{t:this.sound_mc},{t:this.fullScreen_mc},{t:this.instance_15},{t:this.instance_14},{t:this.gravity_explosion_comp}]},1).to({state:[{t:this.instance_16}]},1).to({state:[{t:this.instance_17}]},1).to({state:[]},1).to({state:[{t:this.instance_18}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,256.5,75.5);
p.frameBounds = [rect, rect=new cjs.Rectangle(-200,0,1200,600), rect, new cjs.Rectangle(-262.6,-280.8,1262.7,1281.9), new cjs.Rectangle(-262.6,-280.8,1262.7,1251.8), rect=new cjs.Rectangle(-262.6,-329.4,1262.7,1300.3), rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-200,0,1200,600), new cjs.Rectangle(-262.6,-319.9,1262.7,1780), new cjs.Rectangle(-200,0,1200,600), new cjs.Rectangle(10,0,353,100), new cjs.Rectangle(-200,-10,1200,620), new cjs.Rectangle(-1200,0,3200,600), null, new cjs.Rectangle(-210,-10,1220,620)];


// stage content:
(lib.storage = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// storage
	this.instance = new lib.storage_1();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(400,300,256.5,75.5);
p.frameBounds = [rect];

})(lib = lib||{}, images = images||{}, createjs = createjs||{}, ss = ss||{});
var lib, images, createjs, ss;