/*
 * Succulent & Cactus Collector — built-in starter checklist.
 *
 * Focus: the broad succulent families of southern Africa, the exotic succulents
 * commonly grown in South Africa, and the cacti popular with South African collectors.
 * The stapeliad section is a trimmed list of commonly grown species taken from the
 * Stapeliad Collector checklist compiled by Henry van der Schyff.
 *
 * This is a starter list, not a complete flora. Any name can still be typed in by hand
 * ("Other genus" / "Not in the list"). Check names against a current reference before
 * printing labels.
 *
 * Format: each group lists genera; each genus lists species epithets separated by "|".
 * To add a species, add its epithet to the right genus. To add a genus, add a line.
 */
(function () {
  const GROUPS = [
    {
      id: 'cacti', en: 'Cacti', af: 'Kaktusse',
      genera: {
        Astrophytum: ['Cactaceae', 'asterias|capricorne|caput-medusae|coahuilense|myriostigma|ornatum'],
        Ariocarpus: ['Cactaceae', 'agavoides|bravoanus|fissuratus|kotschoubeyanus|retusus|scaphirostris|trigonus'],
        Austrocylindropuntia: ['Cactaceae', 'cylindrica|subulata'],
        Aztekium: ['Cactaceae', 'hintonii|ritteri'],
        Cephalocereus: ['Cactaceae', 'senilis'],
        Cereus: ['Cactaceae', 'hexagonus|hildmannianus|jamacaru'],
        Cleistocactus: ['Cactaceae', 'baumannii|hyalacanthus|ritteri|samaipatanus|strausii|winteri'],
        Copiapoa: ['Cactaceae', 'cinerascens|cinerea|dealbata|gigantea|humilis|hypogaea|krainziana|longistaminea|tenuissima'],
        Coryphantha: ['Cactaceae', 'cornifera|elephantidens|erecta|macromeris|pallida|sulcata'],
        Cylindropuntia: ['Cactaceae', 'fulgida|imbricata|leptocaulis|pallida|spinosior'],
        Discocactus: ['Cactaceae', 'horstii|placentiformis|zehntneri'],
        Disocactus: ['Cactaceae', 'flagelliformis'],
        Echinocactus: ['Cactaceae', 'horizonthalonius|platyacanthus|polycephalus'],
        Echinocereus: ['Cactaceae', 'cinerascens|coccineus|engelmannii|fendleri|knippelianus|pectinatus|pentalophus|reichenbachii|rigidissimus|scheeri|stramineus|subinermis|triglochidiatus|viridiflorus'],
        Echinopsis: ['Cactaceae', 'ancistrophora|arachnacantha|aurea|calochlora|chamaecereus|eyriesii|huascha|mamillosa|oxygona|pachanoi|schickendantzii|spachiana|subdenudata|tubiflora'],
        Epiphyllum: ['Cactaceae', 'anguliger|hookeri|oxypetalum'],
        Espostoa: ['Cactaceae', 'lanata|melanostele'],
        Ferocactus: ['Cactaceae', 'chrysacanthus|cylindraceus|echidne|emoryi|fordii|glaucescens|gracilis|hamatacanthus|herrerae|histrix|latispinus|macrodiscus|peninsulae|pilosus|robustus|townsendianus|viridescens|wislizeni'],
        Frailea: ['Cactaceae', 'castanea|cataphracta|pygmaea'],
        Gymnocalycium: ['Cactaceae', 'andreae|anisitsii|baldianum|bruchii|calochlorum|cardenasianum|castellanosii|damsii|denudatum|friedrichii|gibbosum|horstii|mihanovichii|monvillei|mostii|pflanzii|quehlianum|ragonesei|saglionis|schickendantzii|spegazzinii|stenopleurum|vatteri'],
        Harrisia: ['Cactaceae', 'balansae|martinii|pomanensis|tortuosa'],
        Kroenleinia: ['Cactaceae', 'grusonii'],
        Mammillaria: ['Cactaceae', 'albilanata|backebergiana|baumii|bocasana|bombycina|candida|carmenae|compressa|crinita|crucigera|decipiens|densispina|duwei|elongata|formosa|geminispina|glassii|guelzowiana|hahniana|herrerae|huitzilopochtli|humboldtii|karwinskiana|klissingiana|laui|lenta|longimamma|magnimamma|marksiana|matudae|microhelia|muehlenpfordtii|mystax|parkinsonii|pectinifera|perbella|picta|plumosa|polythele|prolifera|rhodantha|saboae|schiedeana|senilis|solisioides|spinosissima|theresae|vetula|vetula subsp. gracilis|voburnensis|zeilmanniana'],
        Melocactus: ['Cactaceae', 'azureus|bahiensis|curvispinus|ernestii|intortus|matanzanus|zehntneri'],
        Myrtillocactus: ['Cactaceae', 'geometrizans'],
        Obregonia: ['Cactaceae', 'denegrii'],
        Opuntia: ['Cactaceae', 'aurantiaca|cespitosa|elata|engelmannii|ficus-indica|humifusa|leucotricha|microdasys|monacantha|pubescens|robusta|salmiana|spinulifera|stricta|tomentosa'],
        Oreocereus: ['Cactaceae', 'celsianus|trollii'],
        Pachycereus: ['Cactaceae', 'marginatus|pringlei'],
        Parodia: ['Cactaceae', 'buiningii|chrysacanthion|claviceps|concinna|haselbergii|herteri|leninghausii|magnifica|mammulosa|microsperma|mutabilis|nivosa|ottonis|penicillata|schumanniana|scopa|warasii|werneri'],
        Pelecyphora: ['Cactaceae', 'aselliformis|strobiliformis'],
        Peniocereus: ['Cactaceae', 'serpentinus'],
        Pereskia: ['Cactaceae', 'aculeata|grandifolia'],
        Pilosocereus: ['Cactaceae', 'gounellei|leucocephalus|magnificus|pachycladus'],
        Rebutia: ['Cactaceae', 'fiebrigii|heliosa|marsoneri|minuscula|muscula|narvaecensis|perplexa|pygmaea|senilis|wessneriana'],
        Rhipsalis: ['Cactaceae', 'baccifera|burchellii|cereuscula|crispata|elliptica|pachyptera|paradoxa|pilocarpa|teres'],
        Schlumbergera: ['Cactaceae', 'gaertneri|opuntioides|orssichiana|russelliana|truncata'],
        Selenicereus: ['Cactaceae', 'anthonyanus|chrysocardium|grandiflorus|undatus'],
        Stenocactus: ['Cactaceae', 'coptonogonus|crispatus|multicostatus|phyllacanthus'],
        Stenocereus: ['Cactaceae', 'pruinosus|thurberi'],
        Strombocactus: ['Cactaceae', 'disciformis'],
        Tephrocactus: ['Cactaceae', 'articulatus|geometricus|molinensis'],
        Thelocactus: ['Cactaceae', 'bicolor|conothelos|hexaedrophorus|macdowellii|rinconensis|setispinus'],
        Turbinicarpus: ['Cactaceae', 'alonsoi|lophophoroides|pseudomacrochele|schmiedickeanus|valdezianus|viereckii'],
        Uebelmannia: ['Cactaceae', 'pectinifera']
      }
    },
    {
      id: 'aloes', en: 'Aloes & relatives', af: 'Aalwyne en verwante',
      genera: {
        Aloe: ['Asphodelaceae', 'aculeata|africana|arborescens|brevifolia|broomii|camperi|capitata|castanea|chabaudii|claviflora|comosa|cooperi|cryptopoda|dabenorisana|descoingsii|distans|dorotheae|ecklonis|excelsa|falcata|ferox|framesii|gariepensis|glauca|globuligemma|greatheadii|greatheadii var. davyana|haworthioides|hereroensis|humilis|juvenna|karasbergensis|khamiesensis|krapohliana|lineata|littoralis|longistyla|maculata|marlothii|melanacantha|melanacantha subsp. erinacea|meyeri|microstigma|parvula|pearsonii|peglerae|perfoliata|petricola|pictifolia|polyphylla|pratensis|rauhii|reitzii|reynoldsii|rupestris|speciosa|spectabilis|striata|succotrina|suprafoliata|swynnertonii|thraskii|vanbalenii|vaombe|vera|vryheidensis|zebrina'],
        Aloidendron: ['Asphodelaceae', 'barberae|dichotomum|pillansii|ramosissimum'],
        Aloiampelos: ['Asphodelaceae', 'ciliaris|commixta|decumbens|gracilis|juddii|striatula|tenuior'],
        Aristaloe: ['Asphodelaceae', 'aristata'],
        Gonialoe: ['Asphodelaceae', 'dinteri|sladeniana|variegata'],
        Kumara: ['Asphodelaceae', 'haemanthifolia|plicatilis'],
        Gasteria: ['Asphodelaceae', 'acinacifolia|armstrongii|batesiana|baylissiana|bicolor|brachyphylla|camillae|carinata|carinata var. verrucosa|croucheri|disticha|doreeniae|ellaphieae|excelsa|glauca|glomerata|koenii|loedolffiae|nitida|pillansii|polita|pulchra|rawlinsonii|retusa|tukhelensis|vlokii'],
        Astroloba: ['Asphodelaceae', 'bullulata|congesta|corrugata|foliolosa|herrei|spiralis'],
        Bulbine: ['Asphodelaceae', 'abyssinica|frutescens|haworthioides|latifolia|mesembryanthoides|natalensis']
      }
    },
    {
      id: 'haworthias', en: 'Haworthias', af: 'Haworthias',
      genera: {
        Haworthia: ['Asphodelaceae', 'arachnoidea|aristata|bayeri|blackburniae|bolusii|chloracantha|cooperi|cooperi var. pilifera|cooperi var. truncata|cymbiformis|decipiens|emelyae|emelyae var. comptoniana|gracilis|herbacea|lockwoodii|magnifica|maraisii|marumiana|mirabilis|mucronata|mutica|nortieri|outeniquensis|parksiana|pubescens|pygmaea|reticulata|retusa|semiviva|springbokvlakensis|truncata|truncata var. maughanii|turgida|variegata|wittebergensis|zantneriana'],
        Haworthiopsis: ['Asphodelaceae', 'attenuata|bruynsii|coarctata|fasciata|glauca|granulata|koelmaniorum|limifolia|longiana|nigra|pungens|reinwardtii|scabra|sordida|tessellata|venosa|viscosa|woolleyi'],
        Tulista: ['Asphodelaceae', 'kingiana|marginata|minor|opalina|pumila']
      }
    },
    {
      id: 'mesembs', en: 'Mesembs (vygies) & living stones', af: 'Vygies en klipplante',
      genera: {
        Aloinopsis: ['Aizoaceae', 'luckhoffii|malherbei|rubrolineata|schooneesii'],
        Argyroderma: ['Aizoaceae', 'congregatum|delaetii|fissum|patens|pearsonii|testiculare'],
        Bijlia: ['Aizoaceae', 'tugwelliae'],
        Carpobrotus: ['Aizoaceae', 'acinaciformis|deliciosus|edulis|muirii'],
        Cheiridopsis: ['Aizoaceae', 'denticulata|peculiaris|pillansii|purpurea'],
        Conophytum: ['Aizoaceae', 'acutum|angelicae|bilobum|bolusiae|burgeri|calculus|chauviniae|cubicum|ectypum|ernstii|ficiforme|flavum|frutescens|herreanthus|joubertii|jucundum|lithopsoides|luckhoffii|maughanii|minimum|minutum|obcordellum|pageae|pellucidum|pillansii|quaesitum|ratum|regale|roodiae|stephanii|subfenestratum|tantillum|truncatum|uviforme|velutinum|wettsteinii'],
        Delosperma: ['Aizoaceae', 'ashtonii|cooperi|echinatum|herbeum|lehmannii|lineare|nubigenum|sutherlandii'],
        Didymaotus: ['Aizoaceae', 'lapidiformis'],
        Dinteranthus: ['Aizoaceae', 'microspermus|pole-evansii|vanzylii|wilmotianus'],
        Dracophilus: ['Aizoaceae', 'dealbatus|montis-draconis'],
        Drosanthemum: ['Aizoaceae', 'floribundum|hispidum|speciosum'],
        Faucaria: ['Aizoaceae', 'bosscheana|britteniae|felina|gratiae|subintegra|tigrina'],
        Fenestraria: ['Aizoaceae', 'rhopalophylla|rhopalophylla subsp. aurantiaca'],
        Frithia: ['Aizoaceae', 'humilis|pulchra'],
        Gibbaeum: ['Aizoaceae', 'album|dispar|heathii|petrense|pubescens|velutinum'],
        Glottiphyllum: ['Aizoaceae', 'depressum|linguiforme|longum|nelii|oligocarpum|regium'],
        Lampranthus: ['Aizoaceae', 'aurantiacus|blandus|glaucus|roseus|spectabilis'],
        Lapidaria: ['Aizoaceae', 'margaretae'],
        Lithops: ['Aizoaceae', 'amicorum|aucampiae|bromfieldii|coleorum|comptonii|dinteri|divergens|dorotheae|francisci|fulviceps|gesinae|geyeri|gracilidelineata|hallii|helmutii|herrei|hookeri|julii|karasmontana|lesliei|localis|marmorata|meyeri|naureeniae|olivacea|optica|otzeniana|pseudotruncatella|ruschiorum|salicola|schwantesii|terricolor|vallis-mariae|verruculosa|villetii|viridis|werneri'],
        Mesembryanthemum: ['Aizoaceae', 'barklyi|cordifolium|crystallinum|tortuosum'],
        Mitrophyllum: ['Aizoaceae', 'grande|mitratum'],
        Monilaria: ['Aizoaceae', 'moniliformis|obconica'],
        Muiria: ['Aizoaceae', 'hortenseae'],
        Nananthus: ['Aizoaceae', 'aloides|vittatus'],
        Neohenricia: ['Aizoaceae', 'sibbettii'],
        Oophytum: ['Aizoaceae', 'nanum|oviforme'],
        Oscularia: ['Aizoaceae', 'deltoides'],
        Pleiospilos: ['Aizoaceae', 'bolusii|compactus|nelii|simulans'],
        Rabiea: ['Aizoaceae', 'albinota|cibdela'],
        Schwantesia: ['Aizoaceae', 'ruedebuschii'],
        Stomatium: ['Aizoaceae', 'duthiae|mustellinum|niveum|suaveolens'],
        Tanquana: ['Aizoaceae', 'hilmarii|prismatica'],
        Titanopsis: ['Aizoaceae', 'calcarea|hugo-schlechteri|primosii|schwantesii'],
        Trichodiadema: ['Aizoaceae', 'bulbosum|densum|mirabile|stellatum'],
        Vanheerdea: ['Aizoaceae', 'divergens|roodiae']
      }
    },
    {
      id: 'crassula', en: 'Crassula family (plakkies, echeverias…)', af: 'Crassula-familie (plakkies, echeverias…)',
      genera: {
        Adromischus: ['Crassulaceae', 'alstonii|caryophyllaceus|cooperi|cristatus|filicaulis|hemisphaericus|inamoenus|leucophyllus|liebenbergii|maculatus|mammillaris|marianiae|marianiae var. herrei|montium-klinghardtii|roaneanus|schuldtianus|sphenophyllus|triflorus|trigynus|umbraticola'],
        Aeonium: ['Crassulaceae', 'arboreum|balsamiferum|canariense|castello-paivae|ciliatum|decorum|haworthii|lindleyi|nobile|sedifolium|simsii|tabuliforme|undulatum|urbicum'],
        Cotyledon: ['Crassulaceae', 'barbeyi|campanulata|eliseae|orbiculata|papillaris|pendens|tomentosa|tomentosa subsp. ladismithiensis|velutina|woodii'],
        Crassula: ['Crassulaceae', 'alstonii|arborescens|atropurpurea|ausensis|barbata|brevifolia|capitella|coccinea|columnaris|corallina|cotyledonis|cultrata|deceptor|dejecta|elegans|ernestii|exilis|expansa|hemisphaerica|lactea|mesembryanthemoides|montana|multicava|muscosa|namaquensis|nemorosa|nudicaulis|orbicularis|ovata|pellucida|perfoliata|perfoliata var. minor|perforata|plegmatoides|pubescens|pyramidalis|rogersii|rupestris|rupestris subsp. marnieriana|sarcocaulis|sericea|setulosa|socialis|susannae|swaziensis|tecta|tetragona|tomentosa|umbella'],
        Dudleya: ['Crassulaceae', 'brittonii|farinosa|pulverulenta'],
        Echeveria: ['Crassulaceae', 'affinis|agavoides|cante|chihuahuaensis|colorata|derenbergii|elegans|gibbiflora|harmsii|laui|leucotricha|lilacina|minima|nodulosa|peacockii|pulidonis|pulvinata|purpusorum|runyonii|secunda|setosa|shaviana'],
        Graptopetalum: ['Crassulaceae', 'bellum|macdougallii|mendozae|paraguayense|pentandrum'],
        Kalanchoe: ['Crassulaceae', 'beharensis|blossfeldiana|daigremontiana|delagoensis|eriophylla|fedtschenkoi|gastonis-bonnieri|hildebrandtii|humilis|longiflora|luciae|marmorata|millotii|orgyalis|pinnata|prolifera|pumila|rhombopilosa|rotundifolia|sexangularis|synsepala|thyrsiflora|tomentosa'],
        Pachyphytum: ['Crassulaceae', 'bracteosum|compactum|hookeri|oviferum'],
        Sedum: ['Crassulaceae', 'acre|adolphi|album|allantoides|burrito|clavatum|dasyphyllum|hernandezii|lineare|makinoi|mexicanum|morganianum|nussbaumerianum|pachyphyllum|palmeri|rubrotinctum|sexangulare|spurium|treleasei'],
        Sempervivum: ['Crassulaceae', 'arachnoideum|calcareum|ciliosum|heuffelii|marmoreum|montanum|tectorum'],
        Tylecodon: ['Crassulaceae', 'buchholzianus|cacalioides|grandiflorus|hallii|leucothrix|paniculatus|pearsonii|pygmaeus|racemosus|reticulatus|schaeferianus|singularis|striatus|sulphureus|ventricosus|wallichii']
      }
    },
    {
      id: 'euphorbias', en: 'Euphorbias (melkbosse)', af: 'Melkbosse (euphorbias)',
      genera: {
        Euphorbia: ['Euphorbiaceae', 'aeruginosa|ammak|avasmontana|bubalina|bupleurifolia|candelabrum|caput-medusae|clava|clavarioides|cooperi|cylindrifolia|decaryi|enopla|esculenta|fasciculata|ferox|fimbriata|flanaganii|francoisii|gatbergensis|globosa|gorgonis|grandicornis|grandidens|groenewaldii|hamata|heptagona|horrida|ingens|inermis|knuthii|lactea|leuconeura|lophogona|loricata|mammillaris|mauritanica|meloformis|meloformis subsp. valida|micracantha|milii|multiceps|obesa|obesa subsp. symmetrica|pentagona|polycephala|polygona|pseudoglobosa|pugniformis|pulvinata|resinifera|ritchiei|schinzii|schoenlandii|squarrosa|stellata|stolonifera|susannae|tetragona|tirucalli|tortirama|triangularis|trigona|tuberculata|venenata|virosa|woodii'],
        Jatropha: ['Euphorbiaceae', 'berlandieri|podagrica']
      }
    },
    {
      id: 'stapeliads', en: 'Stapeliads (aasblomme) & Ceropegia', af: 'Aasblomme (stapeliads) en Ceropegia',
      genera: {
        Brachystelma: ['Apocynaceae', 'barberiae'],
        Caralluma: ['Apocynaceae', 'adscendens var. fimbriata|burchardii|crenulata|europaea|flava|foetida|socotrana|umbellata'],
        Ceropegia: ['Apocynaceae', 'africana|ampliata|armandii|dichotoma|fusca|haygarthii|linearis|sandersonii|simoneae|stapeliiformis|woodii'],
        Duvalia: ['Apocynaceae', 'angustiloba|caespitosa|corderoyi|elegans|gracilis|immaculata|maculata|modesta|parviflora|pillansii|polita|sulcata subsp. sulcata|velutina'],
        Echidnopsis: ['Apocynaceae', 'cereiformis|dammanniana|leachii|malum|montana|repens|sharpei|squamulata|urceolata|watsonii'],
        Edithcolea: ['Apocynaceae', 'grandis'],
        Frerea: ['Apocynaceae', 'indica'],
        Hoodia: ['Apocynaceae', 'currorii subsp. lugardii|dregei|flava|gordonii|officinalis subsp. officinalis|parviflora|pilifera subsp. pillansii|ruschii'],
        Huernia: ['Apocynaceae', 'aspera|barbata|bayeri|blyderiverensis|boleana|brevirostris subsp. brevirostris|campanulata|clavigera|concinna|distincta|erinacea|guttata|hislopii|humilis|hystrix|insigniflora|keniensis|kennedyana|kirkii|levyi|loeseneriana|longii subsp. longii|macrocarpa|namaquensis|nouhuysii|oculata|pendula|piersii|pillansii|plowesii|praestans|procumbens|quinta|recondita|schneideriana|stapelioides|thuretii|transvaalensis|verekeri var. verekeri|volkartii|whitesloaneana|zebrina|zebrina subsp. magniflora'],
        Larryleachia: ['Apocynaceae', 'cactiformis|marlothii|picta'],
        Lavrania: ['Apocynaceae', 'haagnerae'],
        Luckhoffia: ['Apocynaceae', 'beukmannii'],
        Notechidnopsis: ['Apocynaceae', 'tessellata'],
        Ophionella: ['Apocynaceae', 'mirkinii'],
        Orbea: ['Apocynaceae', 'carnosa subsp. keithii|caudata|ciliata|cooperi|decaisneana|dummeri|gerstneri subsp. gerstneri|hardyi|huillensis subsp. huillensis|longidens|lugardii|lutea|lutea subsp. vaga|macloughlinii|maculata subsp. maculata|melanantha|namaquensis|paradoxa|pulchella|rogersii|schweinfurthii|semota|sprengeri subsp. sprengeri|tapscottii|umbracula|variegata|verrucosa|woodii'],
        Pectinaria: ['Apocynaceae', 'articulata|longipes subsp. longipes|maughanii'],
        Piaranthus: ['Apocynaceae', 'atrosanguineus|barrydalensis|comptus|cornutus|decipiens|geminatus|parvulus|punctatus'],
        Pseudolithos: ['Apocynaceae', 'caput-viperae|cubiformis|dodsonianus|mccoyi|migiurtinus'],
        Quaqua: ['Apocynaceae', 'acutiloba|armata|incarnata|inversa|linearis|mammillaris|parviflora|pillansii|pruinosa|ramosa'],
        Richtersveldia: ['Apocynaceae', 'columnaris'],
        Stapelia: ['Apocynaceae', 'acuminata|arenosa|asterias|baylissii|cedrimontana|clavicorona|divaricata|engleriana|erectiflora|flavo-purpurea|gettliffei|gigantea|glanduliflora|grandiflora|hirsuta|kwebensis|leendertziae|obducta|olivacea|paniculata|paniculata subsp. scitula|pillansii|pulvinata|rufa|schinzii|similis|surrecta|unicornis|vetula|villetiae'],
        Stapelianthus: ['Apocynaceae', 'arenarius|decaryi|madagascariensis|pilosus'],
        Stapeliopsis: ['Apocynaceae', 'neronis|pillansii|saxatilis|urniflora'],
        Tavaresia: ['Apocynaceae', 'barklyi|meintjesii'],
        Tridentea: ['Apocynaceae', 'gemmiflora|jucunda|pachyrrhiza|virescens'],
        Tromotriche: ['Apocynaceae', 'aperta|baylissii|herrei|pedunculata|pedunculata subsp. longipes|revoluta|thudichumii']
      }
    },
    {
      id: 'caudiciforms', en: 'Caudiciforms, bulbs & shrubby succulents', af: 'Kaudeksplante, bolle en struikvetplante',
      genera: {
        Adenium: ['Apocynaceae', 'arabicum|boehmianum|multiflorum|obesum|oleifolium|somalense|swazicum'],
        Albuca: ['Asparagaceae', 'concordiana|namaquensis|spiralis'],
        Anacampseros: ['Anacampserotaceae', 'arachnoides|baeseckei|comptonii|filamentosa|lanceolata|recurvata|retusa|rufescens|subnuda|telephiastrum'],
        Avonia: ['Anacampserotaceae', 'albissima|papyracea|quinaria|quinaria subsp. alstonii'],
        Boophone: ['Amaryllidaceae', 'disticha|haemanthoides'],
        Bowiea: ['Asparagaceae', 'volubilis'],
        Ceraria: ['Didiereaceae', 'fruticulosa|namaquensis'],
        Cyphostemma: ['Vitaceae', 'bainesii|currorii|juttae|uter'],
        Dioscorea: ['Dioscoreaceae', 'elephantipes|mexicana|sylvatica'],
        Dorstenia: ['Moraceae', 'crispa|foetida|gigas'],
        Eriospermum: ['Asparagaceae', 'paradoxum'],
        Fockea: ['Apocynaceae', 'angustifolia|comaru|edulis|multiflora'],
        Haemanthus: ['Amaryllidaceae', 'albiflos|coccineus|crispus|humilis'],
        Ledebouria: ['Asparagaceae', 'cooperi|revoluta|socialis'],
        Monsonia: ['Geraniaceae', 'crassicaulis|herrei|multifida|patersonii|salmoniflora'],
        Othonna: ['Asteraceae', 'arbuscula|cacalioides|capensis|clavifolia|euphorbioides|herrei|lepidocaulis|retrofracta|triplinervia'],
        Pachypodium: ['Apocynaceae', 'ambongense|baronii|bispinosum|brevicaule|decaryi|densiflorum|eburneum|geayi|horombense|lamerei|lealii|namaquanum|rosulatum|rosulatum subsp. gracilius|saundersii|succulentum|windsorii'],
        Pelargonium: ['Geraniaceae', 'alternans|appendiculatum|carnosum|ceratophyllum|cotyledonis|crithmifolium|echinatum|klinghardtense|lobatum|mirabile|paradoxum|triste'],
        Portulacaria: ['Didiereaceae', 'afra|armiana|pygmaea'],
        Raphionacme: ['Apocynaceae', 'flanaganii|hirsuta|procumbens'],
        Trachyandra: ['Asphodelaceae', 'tortilis'],
        Welwitschia: ['Welwitschiaceae', 'mirabilis']
      }
    },
    {
      id: 'other', en: 'Other succulents (agaves, senecios, hoyas…)', af: 'Ander vetplante (agaves, senecios, hoyas…)',
      genera: {
        Agave: ['Asparagaceae', 'americana|angustifolia|attenuata|bracteosa|colorata|desmetiana|filifera|geminiflora|guiengola|isthmensis|lophantha|macroacantha|ovatifolia|parryi|potatorum|pumila|salmiana|schidigera|sisalana|stricta|tequilana|titanota|univittata|utahensis|victoriae-reginae'],
        Beaucarnea: ['Asparagaceae', 'recurvata|stricta'],
        Cissus: ['Vitaceae', 'quadrangularis'],
        Curio: ['Asteraceae', 'articulatus|citriformis|ficoides|herreanus|radicans|repens|rowleyanus|talinoides|talinoides subsp. mandraliscae'],
        Dracaena: ['Asparagaceae', 'aethiopica|angolensis|hyacinthoides|masoniana|pethera|pinguicula|trifasciata|zeylanica'],
        Hoya: ['Apocynaceae', 'australis|carnosa|kerrii|lacunosa|linearis|obovata|pubicalyx'],
        Kleinia: ['Asteraceae', 'anteuphorbium|fulgens|grantii|neriifolia|petraea|stapeliiformis'],
        Portulaca: ['Portulacaceae', 'grandiflora|molokiniensis'],
        Senecio: ['Asteraceae', 'barbertonicus|crassissimus|haworthii|kleiniiformis|medley-woodii|scaposus']
      }
    }
  ];

  const checklist = {};
  const genusInfo = {};
  GROUPS.forEach((g) => {
    Object.entries(g.genera).forEach(([genus, [family, eps]]) => {
      genusInfo[genus] = { family, group: g.id };
      checklist[genus] = eps.split('|').map((e) => `${genus} ${e.trim()}`);
    });
  });

  window.PLANT_GROUPS = GROUPS.map(({ id, en, af }) => ({ id, en, af }));
  window.GENUS_INFO = genusInfo;
  window.PLANT_CHECKLIST = checklist;
  window.STAPELIAD_CHECKLIST = checklist; // kept for compatibility with older code

  /*
   * Legal flags. These are reminders, not legal advice: lists change, so always check
   * the current CITES appendices and South Africa's NEMBA Alien & Invasive Species Lists.
   */
  window.LEGAL_FLAGS = {
    // CITES Appendix II by genus (whole genus listed, with exceptions noted in the hint)
    citesIIGenera: ['Hoodia', 'Aloe', 'Aloidendron', 'Aloiampelos', 'Aristaloe', 'Gonialoe', 'Kumara',
      'Pachypodium', 'Anacampseros', 'Avonia', 'Welwitschia'],
    // Cactaceae: the whole family is Appendix II except these genera
    citesCactusExempt: ['Pereskia', 'Pereskiopsis', 'Quiabentia'],
    // Whole genera on Appendix I
    citesIGenera: ['Ariocarpus', 'Discocactus', 'Pelecyphora', 'Strombocactus', 'Turbinicarpus', 'Uebelmannia'],
    // Individual species on Appendix I
    citesISpecies: [
      'Astrophytum asterias', 'Aztekium ritteri', 'Mammillaria pectinifera', 'Mammillaria solisioides',
      'Obregonia denegrii', 'Melocactus conoideus', 'Melocactus deinacanthus', 'Melocactus glaucescens',
      'Melocactus paucispinus', 'Pachycereus militaris',
      'Aloe albida', 'Aloe albiflora', 'Aloe alfredii', 'Aloe bakeri', 'Aloe bellatula', 'Aloe calcairophila',
      'Aloe compressa', 'Aloe delphinensis', 'Aloe descoingsii', 'Aloe fragilis', 'Aloe haworthioides',
      'Aloe helenae', 'Aloe laeta', 'Aloe parallelifolia', 'Aloe parvula', 'Aloe pillansii', 'Aloidendron pillansii',
      'Aloe polyphylla', 'Aloe rauhii', 'Aloe suzannae', 'Aloe thorncroftii', 'Aloe versicolor', 'Aloe vossii',
      'Pachypodium ambongense', 'Pachypodium baronii', 'Pachypodium decaryi',
      'Euphorbia ambovombensis', 'Euphorbia capsaintemariensis', 'Euphorbia cremersii', 'Euphorbia cylindrifolia',
      'Euphorbia decaryi', 'Euphorbia francoisii', 'Euphorbia moratii', 'Euphorbia parvicyathophora',
      'Euphorbia quartziticola', 'Euphorbia tulearensis'
    ],
    // Not listed although in a listed genus
    citesNotListed: ['Aloe vera'],
    // NEMBA Alien & Invasive Species Lists (South Africa) — succulents and cacti
    nembaInvasive: [
      'Agave americana', 'Agave sisalana',
      'Austrocylindropuntia cylindrica', 'Austrocylindropuntia subulata',
      'Bryophyllum delagoense', 'Bryophyllum pinnatum', 'Bryophyllum proliferum',
      'Kalanchoe delagoensis', 'Kalanchoe pinnata', 'Kalanchoe prolifera',
      'Cereus hexagonus', 'Cereus hildmannianus', 'Cereus jamacaru',
      'Cylindropuntia fulgida', 'Cylindropuntia imbricata', 'Cylindropuntia leptocaulis',
      'Cylindropuntia pallida', 'Cylindropuntia spinosior',
      'Echinopsis schickendantzii',
      'Harrisia balansae', 'Harrisia martinii', 'Harrisia pomanensis', 'Harrisia tortuosa',
      'Selenicereus undatus', 'Hylocereus undatus', 'Myrtillocactus geometrizans',
      'Opuntia aurantiaca', 'Opuntia cespitosa', 'Opuntia elata', 'Opuntia engelmannii', 'Opuntia ficus-indica',
      'Opuntia humifusa', 'Opuntia leucotricha', 'Opuntia microdasys', 'Opuntia monacantha', 'Opuntia pubescens',
      'Opuntia robusta', 'Opuntia salmiana', 'Opuntia spinulifera', 'Opuntia stricta', 'Opuntia tomentosa',
      'Peniocereus serpentinus', 'Pereskia aculeata'
    ]
  };
})();
