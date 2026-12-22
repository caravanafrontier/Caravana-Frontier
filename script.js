var jugadores = [
   { nombre: "Mark Evans", equipo: "Raimon", posicion: "Portero", elemento: "Tierra", foto: "mark.webp", logoEquipo: "logo_raimon.webp", logoPosicion: "PR.webp", logoElemento: "Tierra.webp" },
    { nombre: "Axel Blaze", equipo: "Raimon", posicion: "Delantero", elemento: "Fuego", foto: "axel.webp", logoEquipo: "logo_raimon.webp", logoPosicion: "DL.webp", logoElemento: "Fuego.webp" },
    { nombre: "Jude Sharp", equipo: "Royal Academy", posicion: "Centrocampista", elemento: "Viento", foto: "jude.webp", logoEquipo: "logo_royal.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp" },
    { nombre: "Nathan Swift", equipo: "Raimon", posicion: "Defensa", elemento: "Viento", foto: "nathan.webp", logoEquipo: "logo_raimon.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp" },
    { nombre: "Jack Wallside", equipo: "Raimon", posicion: "Defensa", elemento: "Tierra", foto: "jack.webp", logoEquipo: "logo_raimon.webp", logoPosicion: "DF.webp", logoElemento: "Tierra.webp" },
{ nombre: "Shawn Froste", equipo: "Alpino", posicion: "Delantero", elemento: "Viento", saga: "IE2", foto: "shawn.webp", logoEquipo: "logo_alpino.webp", logoPosicion: "DL.webp", logoElemento: "Aire.webp", logoSaga: "logo_ie2.webp" },
    { nombre: "Byron Love", equipo: "Instituto Zeus", posicion: "Delantero", elemento: "Bosque", foto: "byron.webp", logoEquipo: "logo_zeus.webp", logoPosicion: "DL.webp", logoElemento: "Bosque.webp" },
     { nombre: "Xene", equipo: "Génesis", posicion: "Delantero", elemento: "Fuego", foto: "xene.webp", logoEquipo: "logo_genesis.webp", logoPosicion: "DL.webp", logoElemento: "Fuego.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "David Samford", equipo: "Royal Academy", posicion: "Delantero", elemento: "Bosque", foto: "david.webp", logoEquipo: "logo_royal.webp", logoPosicion: "DL.webp", logoElemento: "Bosque.webp" },
    { nombre: "Joseph King", equipo: "Royal Academy", posicion: "Portero", elemento: "Fuego", foto: "joseph.webp", logoEquipo: "logo_royal.webp", logoPosicion: "PR.webp", logoElemento: "Fuego.webp" },
    { nombre: "Darren LaChance", equipo: "Fauxshore", posicion: "Portero", elemento: "Bosque", foto: "darren.webp", logoEquipo: "logo_fauxshore.webp", logoPosicion: "PR.webp", logoElemento: "Bosque.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Hurley Kane", equipo: "Mary Times", posicion: "Defensa", elemento: "Viento", foto: "hurley.webp", logoEquipo: "logo_marytimes.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Xavier Foster", equipo: "Inazuma Japón", posicion: "Delantero", elemento: "Fuego", foto: "xavier.webp", logoEquipo: "logo_inazumajapon.webp", logoPosicion: "DL.webp", logoElemento: "Fuego.webp", saga: "IE3", logoSaga: "pero.png" },
    { nombre: "Jordan Greenway", equipo: "Inazuma Japón", posicion: "Centrocampista", elemento: "Bosque", foto: "jordan.webp", logoEquipo: "logo_inazumajapon.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp", saga: "IE3", logoSaga: "pero.png" },
    { nombre: "Kevin Dragonfly", equipo: "Raimon", posicion: "Delantero", elemento: "Bosque", foto: "kevin.webp", logoEquipo: "logo_raimon.webp", logoPosicion: "DL.webp", logoElemento: "Bosque.webp" },
    { nombre: "Tod Ironside", equipo: "Raimon", posicion: "Defensa", elemento: "Fuego", foto: "tod.webp", logoEquipo: "logo_raimon.webp", logoPosicion: "DF.webp", logoElemento: "Fuego.webp" },
    { nombre: "Timmy Saunders", equipo: "Raimon", posicion: "Centrocampista", elemento: "Bosque", foto: "timmy.webp", logoEquipo: "logo_raimon.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp" },
    { nombre: "Sam Kincaid", equipo: "Raimon", posicion: "Centrocampista", elemento: "Fuego", foto: "sam.webp", logoEquipo: "logo_raimon.webp", logoPosicion: "MD.webp", logoElemento: "Fuego.webp" },
    { nombre: "Maxwell Carson", equipo: "Raimon", posicion: "Centrocampista", elemento: "Viento", foto: "max.webp", logoEquipo: "logo_raimon.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp" },
    { nombre: "Steve Grim", equipo: "Raimon", posicion: "Centrocampista", elemento: "Viento", foto: "steve.webp", logoEquipo: "logo_raimon.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp" },
    { nombre: "Jim Wraith", equipo: "Raimon", posicion: "Defensa", elemento: "Bosque", foto: "jim.webp", logoEquipo: "logo_raimon.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp" },
    { nombre: "Bobby Shearer", equipo: "Raimon", posicion: "Defensa", elemento: "Bosque", foto: "bobby.webp", logoEquipo: "logo_raimon.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp" },
    { nombre: "Erik Eagle", equipo: "Raimon", posicion: "Centrocampista", elemento: "Bosque", foto: "erik.webp", logoEquipo: "logo_raimon.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp" },
     { nombre: "Janus", equipo: "Tormenta de Géminis", posicion: "Centrocampista", elemento: "Bosque", foto: "janus.webp", logoEquipo: "logo_geminis.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Dvalin", equipo: "Épsilon", posicion: "Portero", elemento: "Fuego", foto: "dvalin.webp", logoEquipo: "logo_epsilon.webp", logoPosicion: "PR.webp", logoElemento: "Fuego.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Bryce Whittingale", equipo: "Polvo de Diamantes", posicion: "Delantero", elemento: "Viento", foto: "gazelle.webp", logoEquipo: "logo_diamantes.webp", logoPosicion: "DL.webp", logoElemento: "Aire.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Paolo Bianchi", equipo: "Orfeo", posicion: "Delantero", elemento: "Bosque", foto: "paolo.webp", logoEquipo: "logo_orfeo.webp", logoPosicion: "DL.webp", logoElemento: "Bosque.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Hector Helio", equipo: "The Little Giants", posicion: "Portero", elemento: "Tierra", foto: "hector.webp", logoEquipo: "logo_giants.webp", logoPosicion: "PR.webp", logoElemento: "Tierra.webp", saga: "IE3", logoSaga: "pero.png" },
    { nombre: "Edgar Partinus", equipo: "Los Emperadores", posicion: "Delantero", elemento: "Bosque", foto: "edgar.webp", logoEquipo: "logo_emperadores.webp", logoPosicion: "DL.webp", logoElemento: "Bosque.webp", saga: "IE3", logoSaga: "pero.png" },
    { nombre: "Lars Luceafăr", equipo: "El Ogro", posicion: "Portero", elemento: "Tierra", foto: "luceafar.webp", logoEquipo: "logo_ogro.webp", logoPosicion: "PR.webp", logoElemento: "Tierra.webp" },
    { nombre: "Bump Trungus", equipo: "El Ogro", posicion: "Defensa", elemento: "Tierra", foto: "trungus_b.webp", logoEquipo: "logo_ogro.webp", logoPosicion: "DF.webp", logoElemento: "Tierra.webp" },
    { nombre: "Lump Trungus", equipo: "El Ogro", posicion: "Defensa", elemento: "Tierra", foto: "trungus_l.webp", logoEquipo: "logo_ogro.webp", logoPosicion: "DF.webp", logoElemento: "Tierra.webp" },
    { nombre: "Radd Ischer", equipo: "El Ogro", posicion: "Defensa", elemento: "Tierra", foto: "ischer.webp", logoEquipo: "logo_ogro.webp", logoPosicion: "DF.webp", logoElemento: "Tierra.webp" },
    { nombre: "Jynx Jenkins", equipo: "El Ogro", posicion: "Defensa", elemento: "Bosque", foto: "jenkins.webp", logoEquipo: "logo_ogro.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp" },
    { nombre: "Oni Triumvir", equipo: "El Ogro", posicion: "Centrocampista", elemento: "Tierra", foto: "triumvir.webp", logoEquipo: "logo_ogro.webp", logoPosicion: "MD.webp", logoElemento: "Tierra.webp" },
    { nombre: "Drachen Gunther", equipo: "El Ogro", posicion: "Centrocampista", elemento: "Bosque", foto: "gunther.webp", logoEquipo: "logo_ogro.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp" },
    { nombre: "Ichabod Stark", equipo: "El Ogro", posicion: "Centrocampista", elemento: "Viento", foto: "stark.webp", logoEquipo: "logo_ogro.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp" },
    { nombre: "Escavan Malice", equipo: "El Ogro", posicion: "Delantero", elemento: "Viento", foto: "malice.webp", logoEquipo: "logo_ogro.webp", logoPosicion: "DL.webp", logoElemento: "Aire.webp" },
    { nombre: "Bash Lancer", equipo: "El Ogro", posicion: "Delantero", elemento: "Bosque", foto: "lancer.webp", logoEquipo: "logo_ogro.webp", logoPosicion: "DL.webp", logoElemento: "Bosque.webp" },
    { nombre: "Mystral Callous", equipo: "El Ogro", posicion: "Delantero", elemento: "Bosque", foto: "callous.webp", logoEquipo: "logo_ogro.webp", logoPosicion: "DL.webp", logoElemento: "Bosque.webp" },
    { nombre: "Seymour Hillman", equipo: "Inazuma Eleven (Veteranos)", posicion: "Portero", elemento: "Tierra", foto: "hillman_j.webp", logoEquipo: "logo_inazuma_original.webp", logoPosicion: "PR.webp", logoElemento: "Tierra.webp" },
    { nombre: "Charles Island", equipo: "Inazuma Eleven (Veteranos)", posicion: "Defensa", elemento: "Bosque", foto: "island.webp", logoEquipo: "logo_inazuma_original.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp" },
    { nombre: "Garret Hairtown", equipo: "Inazuma Eleven (Veteranos)", posicion: "Defensa", elemento: "Viento", foto: "hairtown.webp", logoEquipo: "logo_inazuma_original.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp" },
    { nombre: "Arthur Sweet", equipo: "Inazuma Eleven (Veteranos)", posicion: "Defensa", elemento: "Fuego", foto: "sweet.webp", logoEquipo: "logo_inazuma_original.webp", logoPosicion: "DF.webp", logoElemento: "Fuego.webp" },
    { nombre: "Peter Mildred", equipo: "Inazuma Eleven (Veteranos)", posicion: "Centrocampista", elemento: "Bosque", foto: "mildred.webp", logoEquipo: "logo_inazuma_original.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp" },
    { nombre: "Josh Nathaniel", equipo: "Inazuma Eleven (Veteranos)", posicion: "Centrocampista", elemento: "Bosque", foto: "nathaniel.webp", logoEquipo: "logo_inazuma_original.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp" },
    { nombre: "Edward Gladstone", equipo: "Inazuma Eleven (Veteranos)", posicion: "Centrocampista", elemento: "Fuego", foto: "gladstone.webp", logoEquipo: "logo_inazuma_original.webp", logoPosicion: "MD.webp", logoElemento: "Fuego.webp" },
    { nombre: "Tyler Thomas", equipo: "Inazuma Eleven (Veteranos)", posicion: "Centrocampista", elemento: "Viento", foto: "thomas_t.webp", logoEquipo: "logo_inazuma_original.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp" },
    { nombre: "Joseph Yosemite", equipo: "Inazuma Eleven (Veteranos)", posicion: "Delantero", elemento: "Tierra", foto: "yosemite.webp", logoEquipo: "logo_inazuma_original.webp", logoPosicion: "DL.webp", logoElemento: "Tierra.webp" },
    { nombre: "Ian Suffolk", equipo: "Inazuma Eleven (Veteranos)", posicion: "Centrocampista", elemento: "Tierra", foto: "suffolk.webp", logoEquipo: "logo_inazuma_original.webp", logoPosicion: "MD.webp", logoElemento: "Tierra.webp" },
    { nombre: "Constant Builder", equipo: "Inazuma Eleven (Veteranos)", posicion: "Delantero", elemento: "Fuego", foto: "builder.webp", logoEquipo: "logo_inazuma_original.webp", logoPosicion: "DL.webp", logoElemento: "Fuego.webp" },
    { nombre: "Ted Poe", equipo: "Inazuma Eleven (Veteranos)", posicion: "Delantero", elemento: "Viento", foto: "poe.webp", logoEquipo: "logo_inazuma_original.webp", logoPosicion: "DL.webp", logoElemento: "Aire.webp" },
    { nombre: "Marshall Heart", equipo: "Inazuma Eleven (Veteranos)", posicion: "Delantero", elemento: "Viento", foto: "heart.webp", logoEquipo: "logo_inazuma_original.webp", logoPosicion: "DL.webp", logoElemento: "Aire.webp" },
    { nombre: "Dom Foreman", equipo: "Inazuma Eleven (Veteranos)", posicion: "Centrocampista", elemento: "Fuego", foto: "foreman.webp", logoEquipo: "logo_inazuma_original.webp", logoPosicion: "MD.webp", logoElemento: "Fuego.webp" },
    { nombre: "Slot MacHines", equipo: "Inazuma Eleven (Veteranos)", posicion: "Defensa", elemento: "Bosque", foto: "machines.webp", logoEquipo: "logo_inazuma_original.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp" },
    { nombre: "Bill Steakspear", equipo: "Inazuma Eleven (Veteranos)", posicion: "Defensa", elemento: "Tierra", foto: "steakspear.webp", logoEquipo: "logo_inazuma_original.webp", logoPosicion: "DF.webp", logoElemento: "Tierra.webp" },
    { nombre: "Herman Muller", equipo: "Kids FC", posicion: "Portero", elemento: "Viento", foto: "herman.webp", logoEquipo: "logo_kids_fc.webp", logoPosicion: "PR.webp", logoElemento: "Aire.webp" },
    { nombre: "Keth Claus", equipo: "Kids FC", posicion: "Defensa", elemento: "Tierra", foto: "claus.webp", logoEquipo: "logo_kids_fc.webp", logoPosicion: "DF.webp", logoElemento: "Tierra.webp" },
    { nombre: "Robert Silver", equipo: "Kids FC", posicion: "Defensa", elemento: "Viento", foto: "silver.webp", logoEquipo: "logo_kids_fc.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp" },
    { nombre: "Izzy Island", equipo: "Kids FC", posicion: "Defensa", elemento: "Tierra", foto: "izzy.webp", logoEquipo: "logo_kids_fc.webp", logoPosicion: "DF.webp", logoElemento: "Tierra.webp" },
    { nombre: "Sothern Newman", equipo: "Kids FC", posicion: "Defensa", elemento: "Fuego", foto: "newman.webp", logoEquipo: "logo_kids_fc.webp", logoPosicion: "DF.webp", logoElemento: "Fuego.webp" },
    { nombre: "Irwin Hall", equipo: "Kids FC", posicion: "Centrocampista", elemento: "Bosque", foto: "hall.webp", logoEquipo: "logo_kids_fc.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp" },
    { nombre: "Taylor Higgins", equipo: "Kids FC", posicion: "Centrocampista", elemento: "Bosque", foto: "higgins.webp", logoEquipo: "logo_kids_fc.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp" },
    { nombre: "Jamie Cool", equipo: "Kids FC", posicion: "Centrocampista", elemento: "Viento", foto: "cool.webp", logoEquipo: "logo_kids_fc.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp" },
    { nombre: "Hans Randall", equipo: "Kids FC", posicion: "Delantero", elemento: "Tierra", foto: "randall.webp", logoEquipo: "logo_kids_fc.webp", logoPosicion: "DL.webp", logoElemento: "Tierra.webp" },
    { nombre: "Michael Riverside", equipo: "Kids FC", posicion: "Centrocampista", elemento: "Bosque", foto: "riverside.webp", logoEquipo: "logo_kids_fc.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp" },
    { nombre: "Maddie Moonlight", equipo: "Kids FC", posicion: "Delantero", elemento: "Fuego", foto: "maddie.webp", logoEquipo: "logo_kids_fc.webp", logoPosicion: "DL.webp", logoElemento: "Fuego.webp" },
    { nombre: "Bart Grantham", equipo: "Kids FC", posicion: "Defensa", elemento: "Tierra", foto: "grantham.webp", logoEquipo: "logo_kids_fc.webp", logoPosicion: "DF.webp", logoElemento: "Tierra.webp" },
    { nombre: "Karl Blue", equipo: "Kids FC", posicion: "Centrocampista", elemento: "Viento", foto: "karl.webp", logoEquipo: "logo_kids_fc.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp" },
    { nombre: "Theakston Plank", equipo: "Kids FC", posicion: "Delantero", elemento: "Viento", foto: "plank.webp", logoEquipo: "logo_kids_fc.webp", logoPosicion: "DL.webp", logoElemento: "Aire.webp" },
    { nombre: "Ken Cake", equipo: "Kids FC", posicion: "Delantero", elemento: "Bosque", foto: "cake.webp", logoEquipo: "logo_kids_fc.webp", logoPosicion: "DL.webp", logoElemento: "Bosque.webp" },
    { nombre: "Mitch Grumble", equipo: "Kids FC", posicion: "Centrocampista", elemento: "Fuego", foto: "grumble.webp", logoEquipo: "logo_kids_fc.webp", logoPosicion: "MD.webp", logoElemento: "Fuego.webp" },    
    { nombre: "Thomas Feldt", equipo: "Instituto Brain", posicion: "Portero", elemento: "Bosque", foto: "feldt.webp", logoEquipo: "logo_brain.webp", logoPosicion: "PR.webp", logoElemento: "Bosque.webp" },
    { nombre: "Harry Leading", equipo: "Instituto Brain", posicion: "Defensa", elemento: "Bosque", foto: "leading.webp", logoEquipo: "logo_brain.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp" },
    { nombre: "Terry Stronger", equipo: "Instituto Brain", posicion: "Defensa", elemento: "Tierra", foto: "stronger.webp", logoEquipo: "logo_brain.webp", logoPosicion: "DF.webp", logoElemento: "Tierra.webp" },
    { nombre: "Philip Marvel", equipo: "Instituto Brain", posicion: "Defensa", elemento: "Viento", foto: "marvel.webp", logoEquipo: "logo_brain.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp" },
    { nombre: "Noel Good", equipo: "Instituto Brain", posicion: "Defensa", elemento: "Bosque", foto: "good.webp", logoEquipo: "logo_brain.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp" },
    { nombre: "Tyron Rock", equipo: "Instituto Brain", posicion: "Centrocampista", elemento: "Tierra", foto: "rock.webp", logoEquipo: "logo_brain.webp", logoPosicion: "MD.webp", logoElemento: "Tierra.webp" },
    { nombre: "Francis Tell", equipo: "Instituto Brain", posicion: "Centrocampista", elemento: "Viento", foto: "tell.webp", logoEquipo: "logo_brain.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp" },
    { nombre: "Samuel Buster", equipo: "Instituto Brain", posicion: "Centrocampista", elemento: "Fuego", foto: "buster.webp", logoEquipo: "logo_brain.webp", logoPosicion: "MD.webp", logoElemento: "Fuego.webp" },
    { nombre: "Jonathan Seller", equipo: "Instituto Brain", posicion: "Delantero", elemento: "Viento", foto: "seller.webp", logoEquipo: "logo_brain.webp", logoPosicion: "DL.webp", logoElemento: "Aire.webp" },
    { nombre: "Victor Kind", equipo: "Instituto Brain", posicion: "Delantero", elemento: "Fuego", foto: "kind.webp", logoEquipo: "logo_brain.webp", logoPosicion: "DL.webp", logoElemento: "Fuego.webp" },
    { nombre: "Neil Turner", equipo: "Instituto Brain", posicion: "Delantero", elemento: "Fuego", foto: "turner.webp", logoEquipo: "logo_brain.webp", logoPosicion: "DL.webp", logoElemento: "Fuego.webp" },
    { nombre: "Reg Underwood", equipo: "Instituto Brain", posicion: "Portero", elemento: "Fuego", foto: "underwood.webp", logoEquipo: "logo_brain.webp", logoPosicion: "PR.webp", logoElemento: "Fuego.webp" },
    { nombre: "Patrick Stiller", equipo: "Instituto Brain", posicion: "Defensa", elemento: "Tierra", foto: "stiller.webp", logoEquipo: "logo_brain.webp", logoPosicion: "DF.webp", logoElemento: "Tierra.webp" },
    { nombre: "Charles Oughtry", equipo: "Instituto Brain", posicion: "Centrocampista", elemento: "Viento", foto: "oughtry.webp", logoEquipo: "logo_brain.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp" },
    { nombre: "Clive Mooney", equipo: "Instituto Brain", posicion: "Delantero", elemento: "Bosque", foto: "mooney.webp", logoEquipo: "logo_brain.webp", logoPosicion: "DL.webp", logoElemento: "Bosque.webp" },
    { nombre: "Neil Waters", equipo: "Instituto Brain", posicion: "Delantero", elemento: "Viento", foto: "waters.webp", logoEquipo: "logo_brain.webp", logoPosicion: "DL.webp", logoElemento: "Aire.webp" },
    { nombre: "Albert Green", equipo: "Instituto Farm", posicion: "Portero", elemento: "Tierra", foto: "green.webp", logoEquipo: "logo_farm.webp", logoPosicion: "PR.webp", logoElemento: "Tierra.webp" },
    { nombre: "Seward Hayseed", equipo: "Instituto Farm", posicion: "Defensa", elemento: "Tierra", foto: "hayseed.webp", logoEquipo: "logo_farm.webp", logoPosicion: "DF.webp", logoElemento: "Tierra.webp" },
    { nombre: "Kent Work", equipo: "Instituto Farm", posicion: "Defensa", elemento: "Bosque", foto: "work.webp", logoEquipo: "logo_farm.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp" },
    { nombre: "Mark Hillvalley", equipo: "Instituto Farm", posicion: "Defensa", elemento: "Tierra", foto: "hillvalley.webp", logoEquipo: "logo_farm.webp", logoPosicion: "DF.webp", logoElemento: "Tierra.webp" },
    { nombre: "Herb Sherman", equipo: "Instituto Farm", posicion: "Defensa", elemento: "Bosque", foto: "sherman.webp", logoEquipo: "logo_farm.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp" },
    { nombre: "Joe Small", equipo: "Instituto Farm", posicion: "Centrocampista", elemento: "Viento", foto: "small.webp", logoEquipo: "logo_farm.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp" },
    { nombre: "Ike Steiner", equipo: "Instituto Farm", posicion: "Centrocampista", elemento: "Tierra", foto: "steiner.webp", logoEquipo: "logo_farm.webp", logoPosicion: "MD.webp", logoElemento: "Tierra.webp" },
    { nombre: "Orville Newman", equipo: "Instituto Farm", posicion: "Centrocampista", elemento: "Fuego", foto: "newman_o.webp", logoEquipo: "logo_farm.webp", logoPosicion: "MD.webp", logoElemento: "Fuego.webp" },
    { nombre: "Tom Walters", equipo: "Instituto Farm", posicion: "Delantero", elemento: "Tierra", foto: "walters.webp", logoEquipo: "logo_farm.webp", logoPosicion: "DL.webp", logoElemento: "Tierra.webp" },
    { nombre: "Daniel Dawson", equipo: "Instituto Farm", posicion: "Delantero", elemento: "Bosque", foto: "dawson.webp", logoEquipo: "logo_farm.webp", logoPosicion: "DL.webp", logoElemento: "Bosque.webp" },
    { nombre: "Stuart Racoonfur", equipo: "Instituto Farm", posicion: "Delantero", elemento: "Fuego", foto: "racoonfur.webp", logoEquipo: "logo_farm.webp", logoPosicion: "DL.webp", logoElemento: "Fuego.webp" },
    { nombre: "Lorne Mower", equipo: "Instituto Farm", posicion: "Portero", elemento: "Bosque", foto: "mower.webp", logoEquipo: "logo_farm.webp", logoPosicion: "PR.webp", logoElemento: "Bosque.webp" },
    { nombre: "Homer Grower", equipo: "Instituto Farm", posicion: "Defensa", elemento: "Viento", foto: "grower.webp", logoEquipo: "logo_farm.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp" },
    { nombre: "Rolf Howells", equipo: "Instituto Farm", posicion: "Centrocampista", elemento: "Bosque", foto: "howells.webp", logoEquipo: "logo_farm.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp" },
    { nombre: "Luke Lively", equipo: "Instituto Farm", posicion: "Delantero", elemento: "Viento", foto: "lively.webp", logoEquipo: "logo_farm.webp", logoPosicion: "DL.webp", logoElemento: "Aire.webp" },
    { nombre: "Ben Nevis", equipo: "Instituto Farm", posicion: "Delantero", elemento: "Tierra", foto: "nevis.webp", logoEquipo: "logo_farm.webp", logoPosicion: "DL.webp", logoElemento: "Tierra.webp" },
    { nombre: "John Neville", equipo: "Instituto Kirkwood", posicion: "Portero", elemento: "Bosque", foto: "neville.webp", logoEquipo: "logo_kirkwood.webp", logoPosicion: "PR.webp", logoElemento: "Bosque.webp" },
    { nombre: "Malcolm Night", equipo: "Instituto Kirkwood", posicion: "Defensa", elemento: "Fuego", foto: "malcolm.webp", logoEquipo: "logo_kirkwood.webp", logoPosicion: "DF.webp", logoElemento: "Fuego.webp" },
    { nombre: "Alfred Meenan", equipo: "Instituto Kirkwood", posicion: "Defensa", elemento: "Tierra", foto: "meenan.webp", logoEquipo: "logo_kirkwood.webp", logoPosicion: "DF.webp", logoElemento: "Tierra.webp" },
    { nombre: "Dan Mirthful", equipo: "Instituto Kirkwood", posicion: "Defensa", elemento: "Viento", foto: "mirthful.webp", logoEquipo: "logo_kirkwood.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp" },
    { nombre: "Ricky Clover", equipo: "Instituto Kirkwood", posicion: "Defensa", elemento: "Bosque", foto: "clover.webp", logoEquipo: "logo_kirkwood.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp" },
    { nombre: "Toby Damian", equipo: "Instituto Kirkwood", posicion: "Centrocampista", elemento: "Tierra", foto: "damian.webp", logoEquipo: "logo_kirkwood.webp", logoPosicion: "MD.webp", logoElemento: "Tierra.webp" },
    { nombre: "York Nashmith", equipo: "Instituto Kirkwood", posicion: "Centrocampista", elemento: "Bosque", foto: "nashmith.webp", logoEquipo: "logo_kirkwood.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp" },
    { nombre: "Zachary Moore", equipo: "Instituto Kirkwood", posicion: "Centrocampista", elemento: "Viento", foto: "moore.webp", logoEquipo: "logo_kirkwood.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp" },
    { nombre: "Marvin Murdock", equipo: "Instituto Kirkwood", posicion: "Delantero", elemento: "Fuego", foto: "marvin.webp", logoEquipo: "logo_kirkwood.webp", logoPosicion: "DL.webp", logoElemento: "Fuego.webp" },
    { nombre: "Thomas Murdock", equipo: "Instituto Kirkwood", posicion: "Delantero", elemento: "Fuego", foto: "thomas_m.webp", logoEquipo: "logo_kirkwood.webp", logoPosicion: "DL.webp", logoElemento: "Fuego.webp" },
    { nombre: "Tyler Murdock", equipo: "Instituto Kirkwood", posicion: "Delantero", elemento: "Fuego", foto: "tyler.webp", logoEquipo: "logo_kirkwood.webp", logoPosicion: "DL.webp", logoElemento: "Fuego.webp" },
    { nombre: "Simon Calier", equipo: "Instituto Kirkwood", posicion: "Portero", elemento: "Fuego", foto: "calier.webp", logoEquipo: "logo_kirkwood.webp", logoPosicion: "PR.webp", logoElemento: "Fuego.webp" },
    { nombre: "Brody Gloom", equipo: "Instituto Kirkwood", posicion: "Defensa", elemento: "Bosque", foto: "gloom.webp", logoEquipo: "logo_kirkwood.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp" },
    { nombre: "Victor Talis", equipo: "Instituto Kirkwood", posicion: "Centrocampista", elemento: "Tierra", foto: "talis.webp", logoEquipo: "logo_kirkwood.webp", logoPosicion: "MD.webp", logoElemento: "Tierra.webp" },
    { nombre: "Eren Middleton", equipo: "Instituto Kirkwood", posicion: "Centrocampista", elemento: "Viento", foto: "middleton.webp", logoEquipo: "logo_kirkwood.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp" },
    { nombre: "Peter Wells", equipo: "Instituto Kirkwood", posicion: "Delantero", elemento: "Tierra", foto: "wells.webp", logoEquipo: "logo_kirkwood.webp", logoPosicion: "DL.webp", logoElemento: "Tierra.webp" },
    { nombre: "Nathan Jones", equipo: "Instituto Occult", posicion: "Portero", elemento: "Bosque", foto: "jones_n.webp", logoEquipo: "logo_occult.webp", logoPosicion: "PR.webp", logoElemento: "Bosque.webp" },
    { nombre: "Russell Walk", equipo: "Instituto Occult", posicion: "Defensa", elemento: "Tierra", foto: "walk.webp", logoEquipo: "logo_occult.webp", logoPosicion: "DF.webp", logoElemento: "Tierra.webp" },
    { nombre: "Jason Jones", equipo: "Instituto Occult", posicion: "Defensa", elemento: "Bosque", foto: "jones_j.webp", logoEquipo: "logo_occult.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp" },
    { nombre: "Ken Furan", equipo: "Instituto Occult", posicion: "Defensa", elemento: "Fuego", foto: "furan.webp", logoEquipo: "logo_occult.webp", logoPosicion: "DF.webp", logoElemento: "Fuego.webp" },
    { nombre: "Jerry Fulton", equipo: "Instituto Occult", posicion: "Defensa", elemento: "Viento", foto: "fulton.webp", logoEquipo: "logo_occult.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp" },
    { nombre: "Ray Mannings", equipo: "Instituto Occult", posicion: "Centrocampista", elemento: "Bosque", foto: "mannings.webp", logoEquipo: "logo_occult.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp" },
    { nombre: "Robert Mayer", equipo: "Instituto Occult", posicion: "Centrocampista", elemento: "Tierra", foto: "mayer.webp", logoEquipo: "logo_occult.webp", logoPosicion: "MD.webp", logoElemento: "Tierra.webp" },
    { nombre: "Alexander Brave", equipo: "Instituto Occult", posicion: "Centrocampista", elemento: "Viento", foto: "brave.webp", logoEquipo: "logo_occult.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp" },
    { nombre: "Johan Tassman", equipo: "Instituto Occult", posicion: "Delantero", elemento: "Bosque", foto: "tassman.webp", logoEquipo: "logo_occult.webp", logoPosicion: "DL.webp", logoElemento: "Bosque.webp" },
    { nombre: "Troy Moon", equipo: "Instituto Occult", posicion: "Delantero", elemento: "Fuego", foto: "troy_moon.webp", logoEquipo: "logo_occult.webp", logoPosicion: "DL.webp", logoElemento: "Fuego.webp" },
    { nombre: "Burt Wolf", equipo: "Instituto Occult", posicion: "Delantero", elemento: "Fuego", foto: "wolf.webp", logoEquipo: "logo_occult.webp", logoPosicion: "DL.webp", logoElemento: "Fuego.webp" },
    { nombre: "Rob Crombie", equipo: "Instituto Occult", posicion: "Portero", elemento: "Viento", foto: "crombie.webp", logoEquipo: "logo_occult.webp", logoPosicion: "PR.webp", logoElemento: "Aire.webp" },
    { nombre: "Chuck Dollman", equipo: "Instituto Occult", posicion: "Defensa", elemento: "Bosque", foto: "dollman.webp", logoEquipo: "logo_occult.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp" },
    { nombre: "Uxley Allen", equipo: "Instituto Occult", posicion: "Centrocampista", elemento: "Fuego", foto: "allen.webp", logoEquipo: "logo_occult.webp", logoPosicion: "MD.webp", logoElemento: "Fuego.webp" },
    { nombre: "Phil Noir", equipo: "Instituto Occult", posicion: "Centrocampista", elemento: "Tierra", foto: "noir.webp", logoEquipo: "logo_occult.webp", logoPosicion: "MD.webp", logoElemento: "Tierra.webp" },
    { nombre: "Mick Askley", equipo: "Instituto Occult", posicion: "Delantero", elemento: "Viento", foto: "askley.webp", logoEquipo: "logo_occult.webp", logoPosicion: "DL.webp", logoElemento: "Aire.webp" },
    { nombre: "Sam Idol", equipo: "Instituto Otaku", posicion: "Portero", elemento: "Viento", foto: "idol.webp", logoEquipo: "logo_otaku.webp", logoPosicion: "PR.webp", logoElemento: "Aire.webp" },
    { nombre: "Marcus Train", equipo: "Instituto Otaku", posicion: "Defensa", elemento: "Tierra", foto: "train.webp", logoEquipo: "logo_otaku.webp", logoPosicion: "DF.webp", logoElemento: "Tierra.webp" },
    { nombre: "Light Nobel", equipo: "Instituto Otaku", posicion: "Defensa", elemento: "Bosque", foto: "nobel.webp", logoEquipo: "logo_otaku.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp" },
    { nombre: "Walter Valiant", equipo: "Instituto Otaku", posicion: "Defensa", elemento: "Tierra", foto: "valiant.webp", logoEquipo: "logo_otaku.webp", logoPosicion: "DF.webp", logoElemento: "Tierra.webp" },
    { nombre: "Spencer Gates", equipo: "Instituto Otaku", posicion: "Defensa", elemento: "Viento", foto: "gates.webp", logoEquipo: "logo_otaku.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp" },
    { nombre: "Josh Spear", equipo: "Instituto Otaku", posicion: "Centrocampista", elemento: "Fuego", foto: "spear.webp", logoEquipo: "logo_otaku.webp", logoPosicion: "MD.webp", logoElemento: "Fuego.webp" },
    { nombre: "Gaby Farmer", equipo: "Instituto Otaku", posicion: "Centrocampista", elemento: "Bosque", foto: "farmer.webp", logoEquipo: "logo_otaku.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp" },
    { nombre: "Anthony Woodbridge", equipo: "Instituto Otaku", posicion: "Centrocampista", elemento: "Viento", foto: "woodbridge.webp", logoEquipo: "logo_otaku.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp" },
    { nombre: "Gus Gamer", equipo: "Instituto Otaku", posicion: "Delantero", elemento: "Fuego", foto: "gamer.webp", logoEquipo: "logo_otaku.webp", logoPosicion: "DL.webp", logoElemento: "Fuego.webp" },
    { nombre: "Mark Gambling", equipo: "Instituto Otaku", posicion: "Delantero", elemento: "Viento", foto: "gambling.webp", logoEquipo: "logo_otaku.webp", logoPosicion: "DL.webp", logoElemento: "Aire.webp" },
    { nombre: "Theodore Master", equipo: "Instituto Otaku", posicion: "Delantero", elemento: "Bosque", foto: "master_t.webp", logoEquipo: "logo_otaku.webp", logoPosicion: "DL.webp", logoElemento: "Bosque.webp" },
    { nombre: "Grant Eldorado", equipo: "Instituto Otaku", posicion: "Portero", elemento: "Tierra", foto: "eldorado.webp", logoEquipo: "logo_otaku.webp", logoPosicion: "PR.webp", logoElemento: "Tierra.webp" },
    { nombre: "Ham Signalman", equipo: "Instituto Otaku", posicion: "Defensa", elemento: "Fuego", foto: "signalman.webp", logoEquipo: "logo_otaku.webp", logoPosicion: "DF.webp", logoElemento: "Fuego.webp" },
    { nombre: "Bill Formby", equipo: "Instituto Otaku", posicion: "Centrocampista", elemento: "Bosque", foto: "formby.webp", logoEquipo: "logo_otaku.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp" },
    { nombre: "Mike Vox", equipo: "Instituto Otaku", posicion: "Centrocampista", elemento: "Viento", foto: "vox.webp", logoEquipo: "logo_otaku.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp" },
    { nombre: "Ollie Webb", equipo: "Instituto Otaku", posicion: "Delantero", elemento: "Tierra", foto: "webb.webp", logoEquipo: "logo_otaku.webp", logoPosicion: "DL.webp", logoElemento: "Tierra.webp" },
    { nombre: "Paul Peabody", equipo: "Raimon", posicion: "Portero", elemento: "Tierra", foto: "peabody.webp", logoEquipo: "logo_raimon.webp", logoPosicion: "PR.webp", logoElemento: "Tierra.webp" },
    { nombre: "William Glass", equipo: "Raimon", posicion: "Delantero", elemento: "Bosque", foto: "willy.webp", logoEquipo: "logo_raimon.webp", logoPosicion: "DL.webp", logoElemento: "Bosque.webp" },
    { nombre: "Shadow Cimmerian", equipo: "Raimon", posicion: "Delantero", elemento: "Bosque", foto: "shadow.webp", logoEquipo: "logo_raimon.webp", logoPosicion: "DL.webp", logoElemento: "Bosque.webp" },
    { nombre: "Morgan Sanders", equipo: "Instituto Shuriken", posicion: "Portero", elemento: "Viento", foto: "sanders.webp", logoEquipo: "logo_shuriken.webp", logoPosicion: "PR.webp", logoElemento: "Aire.webp" },
    { nombre: "Newton Flust", equipo: "Instituto Shuriken", posicion: "Defensa", elemento: "Bosque", foto: "flust.webp", logoEquipo: "logo_shuriken.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp" },
    { nombre: "Jim Hillfort", equipo: "Instituto Shuriken", posicion: "Defensa", elemento: "Tierra", foto: "hillfort.webp", logoEquipo: "logo_shuriken.webp", logoPosicion: "DF.webp", logoElemento: "Tierra.webp" },
    { nombre: "Galen Thunderbird", equipo: "Instituto Shuriken", posicion: "Defensa", elemento: "Fuego", foto: "thunderbird.webp", logoEquipo: "logo_shuriken.webp", logoPosicion: "DF.webp", logoElemento: "Fuego.webp" },
    { nombre: "Finn Stoned", equipo: "Instituto Shuriken", posicion: "Defensa", elemento: "Tierra", foto: "stoned.webp", logoEquipo: "logo_shuriken.webp", logoPosicion: "DF.webp", logoElemento: "Tierra.webp" },
    { nombre: "Phil Wingate", equipo: "Instituto Shuriken", posicion: "Centrocampista", elemento: "Viento", foto: "wingate.webp", logoEquipo: "logo_shuriken.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp" },
    { nombre: "Jez Shell", equipo: "Instituto Shuriken", posicion: "Centrocampista", elemento: "Viento", foto: "shell.webp", logoEquipo: "logo_shuriken.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp" },
    { nombre: "Jupiter Jumper", equipo: "Instituto Shuriken", posicion: "Centrocampista", elemento: "Bosque", foto: "jumper.webp", logoEquipo: "logo_shuriken.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp" },
    { nombre: "Sam Samurai", equipo: "Instituto Shuriken", posicion: "Delantero", elemento: "Fuego", foto: "samurai.webp", logoEquipo: "logo_shuriken.webp", logoPosicion: "DL.webp", logoElemento: "Fuego.webp" },
    { nombre: "Hank Sullivan", equipo: "Instituto Shuriken", posicion: "Delantero", elemento: "Tierra", foto: "sullivan.webp", logoEquipo: "logo_shuriken.webp", logoPosicion: "DL.webp", logoElemento: "Tierra.webp" },
    { nombre: "Sail Bluesea", equipo: "Instituto Shuriken", posicion: "Delantero", elemento: "Viento", foto: "bluesea.webp", logoEquipo: "logo_shuriken.webp", logoPosicion: "DL.webp", logoElemento: "Aire.webp" },
    { nombre: "Kevin Castle", equipo: "Instituto Shuriken", posicion: "Portero", elemento: "Tierra", foto: "castle.webp", logoEquipo: "logo_shuriken.webp", logoPosicion: "PR.webp", logoElemento: "Tierra.webp" },
    { nombre: "John Reynolds", equipo: "Instituto Shuriken", posicion: "Defensa", elemento: "Bosque", foto: "reynolds.webp", logoEquipo: "logo_shuriken.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp" },
    { nombre: "Dan Hopper", equipo: "Instituto Shuriken", posicion: "Centrocampista", elemento: "Viento", foto: "hopper.webp", logoEquipo: "logo_shuriken.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp" },
    { nombre: "Cal Trops", equipo: "Instituto Shuriken", posicion: "Centrocampista", elemento: "Fuego", foto: "trops.webp", logoEquipo: "logo_shuriken.webp", logoPosicion: "MD.webp", logoElemento: "Fuego.webp" },
    { nombre: "Winston Falls", equipo: "Instituto Shuriken", posicion: "Delantero", elemento: "Bosque", foto: "falls.webp", logoEquipo: "logo_shuriken.webp", logoPosicion: "DL.webp", logoElemento: "Bosque.webp" },
   { nombre: "Joe Ingram", equipo: "Instituto Umbrella", posicion: "Portero", elemento: "Bosque", foto: "ingram.webp", logoEquipo: "logo_umbrella.webp", logoPosicion: "PR.webp", logoElemento: "Bosque.webp" },
    { nombre: "Kendall Sefton", equipo: "Instituto Umbrella", posicion: "Defensa", elemento: "Tierra", foto: "sefton.webp", logoEquipo: "logo_umbrella.webp", logoPosicion: "DF.webp", logoElemento: "Tierra.webp" },
    { nombre: "Jason Strike", equipo: "Instituto Umbrella", posicion: "Defensa", elemento: "Fuego", foto: "strike.webp", logoEquipo: "logo_umbrella.webp", logoPosicion: "DF.webp", logoElemento: "Fuego.webp" },
    { nombre: "Norman Porter", equipo: "Instituto Umbrella", posicion: "Defensa", elemento: "Viento", foto: "porter.webp", logoEquipo: "logo_umbrella.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp" },
    { nombre: "Maxwell Claus", equipo: "Instituto Umbrella", posicion: "Defensa", elemento: "Bosque", foto: "claus_m.webp", logoEquipo: "logo_umbrella.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp" },
    { nombre: "Bruce Chaney", equipo: "Instituto Umbrella", posicion: "Centrocampista", elemento: "Fuego", foto: "chaney.webp", logoEquipo: "logo_umbrella.webp", logoPosicion: "MD.webp", logoElemento: "Fuego.webp" },
    { nombre: "Leroy Rhymes", equipo: "Instituto Umbrella", posicion: "Centrocampista", elemento: "Viento", foto: "rhymes.webp", logoEquipo: "logo_umbrella.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp" },
    { nombre: "Mildford Scott", equipo: "Instituto Umbrella", posicion: "Centrocampista", elemento: "Tierra", foto: "scott.webp", logoEquipo: "logo_umbrella.webp", logoPosicion: "MD.webp", logoElemento: "Tierra.webp" },
    { nombre: "Julio Edmonds", equipo: "Instituto Umbrella", posicion: "Centrocampista", elemento: "Bosque", foto: "edmonds.webp", logoEquipo: "logo_umbrella.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp" },
    { nombre: "Cameron Morefield", equipo: "Instituto Umbrella", posicion: "Delantero", elemento: "Viento", foto: "morefield.webp", logoEquipo: "logo_umbrella.webp", logoPosicion: "DL.webp", logoElemento: "Aire.webp" },
    { nombre: "Greg Bernard", equipo: "Instituto Umbrella", posicion: "Delantero", elemento: "Fuego", foto: "bernard.webp", logoEquipo: "logo_umbrella.webp", logoPosicion: "DL.webp", logoElemento: "Fuego.webp" },
    { nombre: "Peter Banker", equipo: "Instituto Umbrella", posicion: "Portero", elemento: "Tierra", foto: "banker.webp", logoEquipo: "logo_umbrella.webp", logoPosicion: "PR.webp", logoElemento: "Tierra.webp" },
    { nombre: "Saul Tunk", equipo: "Instituto Umbrella", posicion: "Defensa", elemento: "Bosque", foto: "tunk.webp", logoEquipo: "logo_umbrella.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp" },
    { nombre: "Alan Most", equipo: "Instituto Umbrella", posicion: "Centrocampista", elemento: "Viento", foto: "most.webp", logoEquipo: "logo_umbrella.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp" },
    { nombre: "Paul Caperock", equipo: "Instituto Umbrella", posicion: "Delantero", elemento: "Tierra", foto: "caperock.webp", logoEquipo: "logo_umbrella.webp", logoPosicion: "DL.webp", logoElemento: "Tierra.webp" },
    { nombre: "Julius Molehill", equipo: "Instituto Umbrella", posicion: "Delantero", elemento: "Fuego", foto: "molehill.webp", logoEquipo: "logo_umbrella.webp", logoPosicion: "DL.webp", logoElemento: "Fuego.webp" },    // Instituto Wild
    { nombre: "Charlie Boardfield", equipo: "Instituto Wild", posicion: "Portero", elemento: "Tierra", foto: "boardfield.webp", logoEquipo: "logo_wild.webp", logoPosicion: "PR.webp", logoElemento: "Tierra.webp" },
    { nombre: "Hugo Talgeese", equipo: "Instituto Wild", posicion: "Defensa", elemento: "Viento", foto: "talgeese.webp", logoEquipo: "logo_wild.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp" },
    { nombre: "Wilson Fishman", equipo: "Instituto Wild", posicion: "Defensa", elemento: "Viento", foto: "fishman.webp", logoEquipo: "logo_wild.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp" },
    { nombre: "Peter Johnson", equipo: "Instituto Wild", posicion: "Defensa", elemento: "Tierra", foto: "johnson.webp", logoEquipo: "logo_wild.webp", logoPosicion: "DF.webp", logoElemento: "Tierra.webp" },
    { nombre: "Leonard O'Shea", equipo: "Instituto Wild", posicion: "Defensa", elemento: "Bosque", foto: "oshea.webp", logoEquipo: "logo_wild.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp" },
    { nombre: "Cham Lion", equipo: "Instituto Wild", posicion: "Centrocampista", elemento: "Fuego", foto: "lion.webp", logoEquipo: "logo_wild.webp", logoPosicion: "MD.webp", logoElemento: "Fuego.webp" },
    { nombre: "Steve Eagle", equipo: "Instituto Wild", posicion: "Centrocampista", elemento: "Viento", foto: "eagle.webp", logoEquipo: "logo_wild.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp" },
    { nombre: "Bruce Monkey", equipo: "Instituto Wild", posicion: "Centrocampista", elemento: "Bosque", foto: "monkey.webp", logoEquipo: "logo_wild.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp" },
    { nombre: "Gary Lancaster", equipo: "Instituto Wild", posicion: "Delantero", elemento: "Tierra", foto: "lancaster.webp", logoEquipo: "logo_wild.webp", logoPosicion: "DL.webp", logoElemento: "Tierra.webp" },
    { nombre: "Harry Snake", equipo: "Instituto Wild", posicion: "Delantero", elemento: "Bosque", foto: "snake.webp", logoEquipo: "logo_wild.webp", logoPosicion: "DL.webp", logoElemento: "Bosque.webp" },
    { nombre: "Adrian Speed", equipo: "Instituto Wild", posicion: "Delantero", elemento: "Viento", foto: "speed.webp", logoEquipo: "logo_wild.webp", logoPosicion: "DL.webp", logoElemento: "Aire.webp" },
    { nombre: "Chad Bullford", equipo: "Instituto Wild", posicion: "Portero", elemento: "Fuego", foto: "bullford.webp", logoEquipo: "logo_wild.webp", logoPosicion: "PR.webp", logoElemento: "Fuego.webp" },
    { nombre: "Alan Coe", equipo: "Instituto Wild", posicion: "Defensa", elemento: "Tierra", foto: "coe.webp", logoEquipo: "logo_wild.webp", logoPosicion: "DF.webp", logoElemento: "Tierra.webp" },
    { nombre: "Philip Anders", equipo: "Instituto Wild", posicion: "Centrocampista", elemento: "Fuego", foto: "anders.webp", logoEquipo: "logo_wild.webp", logoPosicion: "MD.webp", logoElemento: "Fuego.webp" },
    { nombre: "Rocky Rackham", equipo: "Instituto Wild", posicion: "Centrocampista", elemento: "Tierra", foto: "rackham.webp", logoEquipo: "logo_wild.webp", logoPosicion: "MD.webp", logoElemento: "Tierra.webp" },
    { nombre: "Matt Mouseman", equipo: "Instituto Wild", posicion: "Delantero", elemento: "Bosque", foto: "mouseman.webp", logoEquipo: "logo_wild.webp", logoPosicion: "DL.webp", logoElemento: "Bosque.webp" },
   { nombre: "Paul Siddon", equipo: "Instituto Zeus", posicion: "Portero", elemento: "Bosque", foto: "siddon.webp", logoEquipo: "logo_zeus.webp", logoPosicion: "PR.webp", logoElemento: "Bosque.webp" },
    { nombre: "Apollo Light", equipo: "Instituto Zeus", posicion: "Defensa", elemento: "Bosque", foto: "light_a.webp", logoEquipo: "logo_zeus.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp" },
    { nombre: "Jeff Iron", equipo: "Instituto Zeus", posicion: "Defensa", elemento: "Tierra", foto: "iron.webp", logoEquipo: "logo_zeus.webp", logoPosicion: "DF.webp", logoElemento: "Tierra.webp" },
    { nombre: "Lane War", equipo: "Instituto Zeus", posicion: "Defensa", elemento: "Fuego", foto: "war.webp", logoEquipo: "logo_zeus.webp", logoPosicion: "DF.webp", logoElemento: "Fuego.webp" },
    { nombre: "Danny Wood", equipo: "Instituto Zeus", posicion: "Defensa", elemento: "Bosque", foto: "wood_d.webp", logoEquipo: "logo_zeus.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp" },
    { nombre: "Artie Mishman", equipo: "Instituto Zeus", posicion: "Centrocampista", elemento: "Viento", foto: "mishman.webp", logoEquipo: "logo_zeus.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp" },
    { nombre: "Arion Matlock", equipo: "Instituto Zeus", posicion: "Centrocampista", elemento: "Viento", foto: "matlock.webp", logoEquipo: "logo_zeus.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp" },
    { nombre: "Wesley Knox", equipo: "Instituto Zeus", posicion: "Centrocampista", elemento: "Tierra", foto: "knox.webp", logoEquipo: "logo_zeus.webp", logoPosicion: "MD.webp", logoElemento: "Tierra.webp" },
    { nombre: "Jonas Demetrius", equipo: "Instituto Zeus", posicion: "Delantero", elemento: "Fuego", foto: "demetrius.webp", logoEquipo: "logo_zeus.webp", logoPosicion: "DL.webp", logoElemento: "Fuego.webp" },
    { nombre: "Henry House", equipo: "Instituto Zeus", posicion: "Delantero", elemento: "Tierra", foto: "house.webp", logoEquipo: "logo_zeus.webp", logoPosicion: "DL.webp", logoElemento: "Tierra.webp" },
    { nombre: "Iggy Russ", equipo: "Instituto Zeus", posicion: "Portero", elemento: "Fuego", foto: "russ.webp", logoEquipo: "logo_zeus.webp", logoPosicion: "PR.webp", logoElemento: "Fuego.webp" },
    { nombre: "Gus Heeley", equipo: "Instituto Zeus", posicion: "Defensa", elemento: "Viento", foto: "heeley.webp", logoEquipo: "logo_zeus.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp" },
    { nombre: "Harry Closs", equipo: "Instituto Zeus", posicion: "Centrocampista", elemento: "Bosque", foto: "closs.webp", logoEquipo: "logo_zeus.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp" },
    { nombre: "Andy Chronic", equipo: "Instituto Zeus", posicion: "Delantero", elemento: "Viento", foto: "chronic.webp", logoEquipo: "logo_zeus.webp", logoPosicion: "DL.webp", logoElemento: "Aire.webp" },
    { nombre: "Ned Yousef", equipo: "Instituto Zeus", posicion: "Delantero", elemento: "Bosque", foto: "yousef.webp", logoEquipo: "logo_zeus.webp", logoPosicion: "DL.webp", logoElemento: "Bosque.webp" },
    { nombre: "Peter Drent", equipo: "Royal Academy", posicion: "Defensa", elemento: "Tierra", foto: "drent.webp", logoEquipo: "logo_royal.webp", logoPosicion: "DF.webp", logoElemento: "Tierra.webp" },
    { nombre: "Ben Simmons", equipo: "Royal Academy", posicion: "Defensa", elemento: "Bosque", foto: "simmons.webp", logoEquipo: "logo_royal.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp" },
    { nombre: "Alan Master", equipo: "Royal Academy", posicion: "Defensa", elemento: "Viento", foto: "master.webp", logoEquipo: "logo_royal.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp" },
    { nombre: "Gus Martin", equipo: "Royal Academy", posicion: "Defensa", elemento: "Bosque", foto: "martin.webp", logoEquipo: "logo_royal.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp" },
    { nombre: "Herman Waldon", equipo: "Royal Academy", posicion: "Centrocampista", elemento: "Viento", foto: "waldon.webp", logoEquipo: "logo_royal.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp" },
    { nombre: "John Bloom", equipo: "Royal Academy", posicion: "Centrocampista", elemento: "Fuego", foto: "bloom.webp", logoEquipo: "logo_royal.webp", logoPosicion: "MD.webp", logoElemento: "Fuego.webp" },
    { nombre: "Derek Swing", equipo: "Royal Academy", posicion: "Centrocampista", elemento: "Viento", foto: "swing.webp", logoEquipo: "logo_royal.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp" },
    { nombre: "Daniel Hatch", equipo: "Royal Academy", posicion: "Delantero", elemento: "Bosque", foto: "hatch.webp", logoEquipo: "logo_royal.webp", logoPosicion: "DL.webp", logoElemento: "Bosque.webp" },
    { nombre: "Bob Carlton", equipo: "Royal Academy", posicion: "Portero", elemento: "Tierra", foto: "carlton.webp", logoEquipo: "logo_royal.webp", logoPosicion: "PR.webp", logoElemento: "Tierra.webp" },
    { nombre: "Cliff Tomlinson", equipo: "Royal Academy", posicion: "Defensa", elemento: "Fuego", foto: "tomlinson.webp", logoEquipo: "logo_royal.webp", logoPosicion: "DF.webp", logoElemento: "Fuego.webp" },
    { nombre: "Jim Lawrenson", equipo: "Royal Academy", posicion: "Centrocampista", elemento: "Tierra", foto: "lawrenson.webp", logoEquipo: "logo_royal.webp", logoPosicion: "MD.webp", logoElemento: "Tierra.webp" },
    { nombre: "Barry Potts", equipo: "Royal Academy", posicion: "Delantero", elemento: "Fuego", foto: "potts.webp", logoEquipo: "logo_royal.webp", logoPosicion: "DL.webp", logoElemento: "Fuego.webp" },
    { nombre: "Steve Ingham", equipo: "Royal Academy", posicion: "Delantero", elemento: "Viento", foto: "ingham.webp", logoEquipo: "logo_royal.webp", logoPosicion: "DL.webp", logoElemento: "Aire.webp" },
    { nombre: "Suzanne Yuma", equipo: "Sally's", posicion: "Portero", elemento: "Tierra", foto: "yuma.webp", logoEquipo: "logo_sallys.webp", logoPosicion: "PR.webp", logoElemento: "Tierra.webp" },
    { nombre: "Tammy Fielding", equipo: "Sally's", posicion: "Defensa", elemento: "Bosque", foto: "fielding.webp", logoEquipo: "logo_sallys.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp" },
    { nombre: "Alex Lovely", equipo: "Sally's", posicion: "Defensa", elemento: "Viento", foto: "lovely.webp", logoEquipo: "logo_sallys.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp" },
    { nombre: "Louis Hillside", equipo: "Sally's", posicion: "Defensa", elemento: "Tierra", foto: "hillside.webp", logoEquipo: "logo_sallys.webp", logoPosicion: "DF.webp", logoElemento: "Tierra.webp" },
    { nombre: "Ness Sheldon", equipo: "Sally's", posicion: "Defensa", elemento: "Fuego", foto: "sheldon.webp", logoEquipo: "logo_sallys.webp", logoPosicion: "DF.webp", logoElemento: "Fuego.webp" },
    { nombre: "Lizzy Squirrel", equipo: "Sally's", posicion: "Centrocampista", elemento: "Bosque", foto: "squirrel.webp", logoEquipo: "logo_sallys.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp" },
    { nombre: "Kippy Jones", equipo: "Sally's", posicion: "Centrocampista", elemento: "Viento", foto: "jones_k.webp", logoEquipo: "logo_sallys.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp" },
    { nombre: "Fayette Riversong", equipo: "Sally's", posicion: "Centrocampista", elemento: "Tierra", foto: "riversong.webp", logoEquipo: "logo_sallys.webp", logoPosicion: "MD.webp", logoElemento: "Tierra.webp" },
    { nombre: "Samantha Moonlight", equipo: "Sally's", posicion: "Delantero", elemento: "Fuego", foto: "moonlight.webp", logoEquipo: "logo_sallys.webp", logoPosicion: "DL.webp", logoElemento: "Fuego.webp" },
    { nombre: "Mitch Sandstone", equipo: "Sally's", posicion: "Delantero", elemento: "Tierra", foto: "sandstone.webp", logoEquipo: "logo_sallys.webp", logoPosicion: "DL.webp", logoElemento: "Tierra.webp" },
    { nombre: "Eddie Prentice", equipo: "Sally's", posicion: "Delantero", elemento: "Bosque", foto: "prentice.webp", logoEquipo: "logo_sallys.webp", logoPosicion: "DL.webp", logoElemento: "Bosque.webp" },
    { nombre: "Alf Holmes", equipo: "Sally's", posicion: "Portero", elemento: "Viento", foto: "holmes.webp", logoEquipo: "logo_sallys.webp", logoPosicion: "PR.webp", logoElemento: "Aire.webp" },
    { nombre: "Ian Stager", equipo: "Sally's", posicion: "Defensa", elemento: "Bosque", foto: "stager.webp", logoEquipo: "logo_sallys.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp" },
    { nombre: "Fred Crumb", equipo: "Sally's", posicion: "Centrocampista", elemento: "Fuego", foto: "crumb.webp", logoEquipo: "logo_sallys.webp", logoPosicion: "MD.webp", logoElemento: "Fuego.webp" },
    { nombre: "Dough Baughan", equipo: "Sally's", posicion: "Delantero", elemento: "Viento", foto: "baughan.webp", logoEquipo: "logo_sallys.webp", logoPosicion: "DL.webp", logoElemento: "Aire.webp" },
    { nombre: "Pip Daltry", equipo: "Sally's", posicion: "Delantero", elemento: "Tierra", foto: "daltry.webp", logoEquipo: "logo_sallys.webp", logoPosicion: "DL.webp", logoElemento: "Tierra.webp" },
       { nombre: "Ben North", equipo: "Polvo de Diamantes", posicion: "Portero", elemento: "Montaña", foto: "beluga.webp", logoEquipo: "logo_polvo_diamantes.webp", logoPosicion: "PR.webp", logoElemento: "Tierra.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Alan Downhill", equipo: "Polvo de Diamantes", posicion: "Defensa", elemento: "Aire", foto: "arkew.webp", logoEquipo: "logo_polvo_diamantes.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Claire Lesnow", equipo: "Polvo de Diamantes", posicion: "Defensa", elemento: "Aire", foto: "clear.webp", logoEquipo: "logo_polvo_diamantes.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Albert Denver", equipo: "Polvo de Diamantes", posicion: "Defensa", elemento: "Montaña", foto: "gocker.webp", logoEquipo: "logo_polvo_diamantes.webp", logoPosicion: "DF.webp", logoElemento: "Tierra.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Lucy Hailstone", equipo: "Polvo de Diamantes", posicion: "Centrocampista", elemento: "Fuego", foto: "icer.webp", logoEquipo: "logo_polvo_diamantes.webp", logoPosicion: "MD.webp", logoElemento: "Fuego.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Brad Coldwater", equipo: "Polvo de Diamantes", posicion: "Centrocampista", elemento: "Montaña", foto: "balen.webp", logoEquipo: "logo_polvo_diamantes.webp", logoPosicion: "MD.webp", logoElemento: "Tierra.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Dawson Foxx", equipo: "Polvo de Diamantes", posicion: "Centrocampista", elemento: "Aire", foto: "droll.webp", logoEquipo: "logo_polvo_diamantes.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Ving Rice", equipo: "Polvo de Diamantes", posicion: "Centrocampista", elemento: "Aire", foto: "rhine.webp", logoEquipo: "logo_polvo_diamantes.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Bernie White", equipo: "Polvo de Diamantes", posicion: "Delantero", elemento: "Aire", foto: "blown.webp", logoEquipo: "logo_polvo_diamantes.webp", logoPosicion: "DL.webp", logoElemento: "Aire.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Denzel Freezer", equipo: "Polvo de Diamantes", posicion: "Delantero", elemento: "Montaña", foto: "frost.webp", logoEquipo: "logo_polvo_diamantes.webp", logoPosicion: "DL.webp", logoElemento: "Tierra.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Nelson Rockwell", equipo: "Génesis", posicion: "Portero", elemento: "Aire", foto: "nero.webp", logoEquipo: "logo_genesis.webp", logoPosicion: "PR.webp", logoElemento: "Aire.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Gail Baker", equipo: "Génesis", posicion: "Defensa", elemento: "Aire", foto: "gele.webp", logoEquipo: "logo_genesis.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Kim Powell", equipo: "Génesis", posicion: "Defensa", elemento: "Fuego", foto: "kiburn.webp", logoEquipo: "logo_genesis.webp", logoPosicion: "DF.webp", logoElemento: "Fuego.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Zack Cummings", equipo: "Génesis", posicion: "Defensa", elemento: "Montaña", foto: "zohen.webp", logoEquipo: "logo_genesis.webp", logoPosicion: "DF.webp", logoElemento: "Tierra.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Hunt Mercer", equipo: "Génesis", posicion: "Defensa", elemento: "Montaña", foto: "hauser.webp", logoEquipo: "logo_genesis.webp", logoPosicion: "DF.webp", logoElemento: "Tierra.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Connor Murray", equipo: "Génesis", posicion: "Centrocampista", elemento: "Fuego", foto: "kormer.webp", logoEquipo: "logo_genesis.webp", logoPosicion: "MD.webp", logoElemento: "Fuego.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Katie Brown", equipo: "Génesis", posicion: "Centrocampista", elemento: "Bosque", foto: "kiwill.webp", logoEquipo: "logo_genesis.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Ashton Malone", equipo: "Génesis", posicion: "Centrocampista", elemento: "Bosque", foto: "ark.webp", logoEquipo: "logo_genesis.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Wilbur Watkins", equipo: "Génesis", posicion: "Delantero", elemento: "Bosque", foto: "wittz.webp", logoEquipo: "logo_genesis.webp", logoPosicion: "DL.webp", logoElemento: "Bosque.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Isabelle Trick", equipo: "Génesis", posicion: "Centrocampista", elemento: "Aire", foto: "bellatrix.webp", logoEquipo: "logo_genesis.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Adam Ropes", equipo: "Alpino", posicion: "Portero", elemento: "Aire", foto: "ropes.webp", logoEquipo: "logo_alpino.webp", logoPosicion: "PR.webp", logoElemento: "Aire.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Joaquine Downtown", equipo: "Alpino", posicion: "Defensa", elemento: "Fuego", foto: "downtown.webp", logoEquipo: "logo_alpino.webp", logoPosicion: "DF.webp", logoElemento: "Fuego.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Milton Bindings", equipo: "Alpino", posicion: "Defensa", elemento: "Aire", foto: "bindings.webp", logoEquipo: "logo_alpino.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Spike Gleeson", equipo: "Alpino", posicion: "Defensa", elemento: "Bosque", foto: "gleeson.webp", logoEquipo: "logo_alpino.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Sean Snowfield", equipo: "Alpino", posicion: "Centrocampista", elemento: "Montaña", foto: "snowfield.webp", logoEquipo: "logo_alpino.webp", logoPosicion: "MD.webp", logoElemento: "Tierra.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Kerry Bootgaiter", equipo: "Alpino", posicion: "Centrocampista", elemento: "Aire", foto: "bootgaiter.webp", logoEquipo: "logo_alpino.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Maddox Rock", equipo: "Alpino", posicion: "Centrocampista", elemento: "Bosque", foto: "maddox.webp", logoEquipo: "logo_alpino.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Robert Skipolson", equipo: "Alpino", posicion: "Centrocampista", elemento: "Bosque", foto: "skipolson.webp", logoEquipo: "logo_alpino.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Roland Climbstein", equipo: "Alpino", posicion: "Delantero", elemento: "Aire", foto: "climbstein.webp", logoEquipo: "logo_alpino.webp", logoPosicion: "DL.webp", logoElemento: "Aire.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Quentin Rackner", equipo: "Alpino", posicion: "Delantero", elemento: "Bosque", foto: "rackner.webp", logoEquipo: "logo_alpino.webp", logoPosicion: "DL.webp", logoElemento: "Bosque.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Trent Peggs", equipo: "Alpino", posicion: "Portero", elemento: "Montaña", foto: "peggs.webp", logoEquipo: "logo_alpino.webp", logoPosicion: "PR.webp", logoElemento: "Tierra.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Martin Ursus", equipo: "Alpino", posicion: "Defensa", elemento: "Bosque", foto: "ursus.webp", logoEquipo: "logo_alpino.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Pete Bogg", equipo: "Alpino", posicion: "Centrocampista", elemento: "Fuego", foto: "bogg.webp", logoEquipo: "logo_alpino.webp", logoPosicion: "MD.webp", logoElemento: "Fuego.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Gem Strata", equipo: "Alpino", posicion: "Defensa", elemento: "Fuego", foto: "strata.webp", logoEquipo: "logo_alpino.webp", logoPosicion: "DF.webp", logoElemento: "Fuego.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Horace Onlign", equipo: "Alpino", posicion: "Delantero", elemento: "Bosque", foto: "onlign.webp", logoEquipo: "logo_alpino.webp", logoPosicion: "DL.webp", logoElemento: "Bosque.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Crane Kik", equipo: "Claustro Sagrado", posicion: "Portero", elemento: "Bosque", foto: "kik.webp", logoEquipo: "logo_claustro_sagrado.webp", logoPosicion: "PR.webp", logoElemento: "Bosque.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Parry Waxon", equipo: "Claustro Sagrado", posicion: "Defensa", elemento: "Aire", foto: "waxon.webp", logoEquipo: "logo_claustro_sagrado.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Bri Spark", equipo: "Claustro Sagrado", posicion: "Defensa", elemento: "Montaña", foto: "sparky.webp", logoEquipo: "logo_claustro_sagrado.webp", logoPosicion: "DF.webp", logoElemento: "Tierra.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Max Fortune", equipo: "Claustro Sagrado", posicion: "Defensa", elemento: "Bosque", foto: "fortune.webp", logoEquipo: "logo_claustro_sagrado.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Brendan Water", equipo: "Claustro Sagrado", posicion: "Defensa", elemento: "Fuego", foto: "water.webp", logoEquipo: "logo_claustro_sagrado.webp", logoPosicion: "DF.webp", logoElemento: "Fuego.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Junior Fardream", equipo: "Claustro Sagrado", posicion: "Centrocampista", elemento: "Bosque", foto: "fardream.webp", logoEquipo: "logo_claustro_sagrado.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Ian Telektual", equipo: "Claustro Sagrado", posicion: "Centrocampista", elemento: "Aire", foto: "telektual.webp", logoEquipo: "logo_claustro_sagrado.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Lee Dinglite", equipo: "Claustro Sagrado", posicion: "Centrocampista", elemento: "Bosque", foto: "dinglite.webp", logoEquipo: "logo_claustro_sagrado.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Marshall Artz", equipo: "Claustro Sagrado", posicion: "Delantero", elemento: "Fuego", foto: "marshall.webp", logoEquipo: "logo_claustro_sagrado.webp", logoPosicion: "DL.webp", logoElemento: "Fuego.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Tyke Wando", equipo: "Claustro Sagrado", posicion: "Delantero", elemento: "Bosque", foto: "wando.webp", logoEquipo: "logo_claustro_sagrado.webp", logoPosicion: "DL.webp", logoElemento: "Bosque.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Dirk Artz", equipo: "Claustro Sagrado", posicion: "Delantero", elemento: "Aire", foto: "dirk.webp", logoEquipo: "logo_claustro_sagrado.webp", logoPosicion: "DL.webp", logoElemento: "Aire.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Scott Banyan", equipo: "Claustro Sagrado", posicion: "Defensa", elemento: "Bosque", foto: "scotty.webp", logoEquipo: "logo_claustro_sagrado.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Earnest Bookworm", equipo: "Claustro Sagrado", posicion: "Portero", elemento: "Aire", foto: "bookworm.webp", logoEquipo: "logo_claustro_sagrado.webp", logoPosicion: "PR.webp", logoElemento: "Aire.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Ollie Gami", equipo: "Claustro Sagrado", posicion: "Defensa", elemento: "Bosque", foto: "gami.webp", logoEquipo: "logo_claustro_sagrado.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Roman Kandel", equipo: "Claustro Sagrado", posicion: "Centrocampista", elemento: "Fuego", foto: "kandel.webp", logoEquipo: "logo_claustro_sagrado.webp", logoPosicion: "MD.webp", logoElemento: "Fuego.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Don Ation", equipo: "Claustro Sagrado", posicion: "Delantero", elemento: "Aire", foto: "ation.webp", logoEquipo: "logo_claustro_sagrado.webp", logoPosicion: "DL.webp", logoElemento: "Aire.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Drancis Fake", equipo: "Instituto Fauxshore", posicion: "Defensa", elemento: "Aire", foto: "fake.webp", logoEquipo: "logo_fauxshore.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Mick Mishap", equipo: "Instituto Fauxshore", posicion: "Defensa", elemento: "Bosque", foto: "mishap.webp", logoEquipo: "logo_fauxshore.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Louis Leave", equipo: "Instituto Fauxshore", posicion: "Defensa", elemento: "Fuego", foto: "leave.webp", logoEquipo: "logo_fauxshore.webp", logoPosicion: "DF.webp", logoElemento: "Fuego.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Maurice Badgame", equipo: "Instituto Fauxshore", posicion: "Defensa", elemento: "Montaña", foto: "badgame.webp", logoEquipo: "logo_fauxshore.webp", logoPosicion: "DF.webp", logoElemento: "Tierra.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Cannon Random", equipo: "Instituto Fauxshore", posicion: "Centrocampista", elemento: "Fuego", foto: "random.webp", logoEquipo: "logo_fauxshore.webp", logoPosicion: "MD.webp", logoElemento: "Fuego.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Ulric Richmen", equipo: "Instituto Fauxshore", posicion: "Centrocampista", elemento: "Bosque", foto: "richmen.webp", logoEquipo: "logo_fauxshore.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Dave Fate", equipo: "Instituto Fauxshore", posicion: "Delantero", elemento: "Fuego", foto: "fate.webp", logoEquipo: "logo_fauxshore.webp", logoPosicion: "DL.webp", logoElemento: "Fuego.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Dany Destiny", equipo: "Instituto Fauxshore", posicion: "Defensa", elemento: "Fuego", foto: "destiny.webp", logoEquipo: "logo_fauxshore.webp", logoPosicion: "DF.webp", logoElemento: "Fuego.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Spencer Duskplay", equipo: "Instituto Fauxshore", posicion: "Centrocampista", elemento: "Aire", foto: "duskplay.webp", logoEquipo: "logo_fauxshore.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Jonathan Luckyman", equipo: "Instituto Fauxshore", posicion: "Delantero", elemento: "Bosque", foto: "luckyman.webp", logoEquipo: "logo_fauxshore.webp", logoPosicion: "DL.webp", logoElemento: "Bosque.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Joe Poker", equipo: "Instituto Fauxshore", posicion: "Delantero", elemento: "Fuego", foto: "poker.webp", logoEquipo: "logo_fauxshore.webp", logoPosicion: "DL.webp", logoElemento: "Fuego.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Wiley Cracker", equipo: "Instituto Fauxshore", posicion: "Portero", elemento: "Fuego", foto: "cracker.webp", logoEquipo: "logo_fauxshore.webp", logoPosicion: "PR.webp", logoElemento: "Fuego.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Mark Failing", equipo: "Instituto Fauxshore", posicion: "Delantero", elemento: "Bosque", foto: "failing.webp", logoEquipo: "logo_fauxshore.webp", logoPosicion: "DL.webp", logoElemento: "Bosque.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Alton Cotts", equipo: "Instituto Fauxshore", posicion: "Centrocampista", elemento: "Montaña", foto: "cotts.webp", logoEquipo: "logo_fauxshore.webp", logoPosicion: "MD.webp", logoElemento: "Tierra.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Mike Passing", equipo: "Instituto Fauxshore", posicion: "Delantero", elemento: "Aire", foto: "passing.webp", logoEquipo: "logo_fauxshore.webp", logoPosicion: "DL.webp", logoElemento: "Aire.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Knowle Bathers", equipo: "Instituto Fauxshore", posicion: "Portero", elemento: "Aire", foto: "bathers.webp", logoEquipo: "logo_fauxshore.webp", logoPosicion: "PR.webp", logoElemento: "Aire.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Rocky Black", equipo: "Instituto Mary Times", posicion: "Portero", elemento: "Fuego", foto: "rocky.webp", logoEquipo: "logo_mary_times.webp", logoPosicion: "PR.webp", logoElemento: "Fuego.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Chad Taylor", equipo: "Instituto Mary Times", posicion: "Defensa", elemento: "Aire", foto: "diver.webp", logoEquipo: "logo_mary_times.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Victor Hills", equipo: "Instituto Mary Times", posicion: "Defensa", elemento: "Montaña", foto: "hills.webp", logoEquipo: "logo_mary_times.webp", logoPosicion: "DF.webp", logoElemento: "Tierra.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Hurley Kane", equipo: "Instituto Mary Times", posicion: "Defensa", elemento: "Aire", foto: "hurley.webp", logoEquipo: "logo_mary_times.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Hector Redding", equipo: "Instituto Mary Times", posicion: "Defensa", elemento: "Fuego", foto: "redding.webp", logoEquipo: "logo_mary_times.webp", logoPosicion: "DF.webp", logoElemento: "Fuego.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Mackenzie Fordline", equipo: "Instituto Mary Times", posicion: "Centrocampista", elemento: "Aire", foto: "fordline.webp", logoEquipo: "logo_mary_times.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Cadence Soundtown", equipo: "Instituto Mary Times", posicion: "Centrocampista", elemento: "Bosque", foto: "soundtown.webp", logoEquipo: "logo_mary_times.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Dora Delight", equipo: "Instituto Mary Times", posicion: "Centrocampista", elemento: "Fuego", foto: "delight.webp", logoEquipo: "logo_mary_times.webp", logoPosicion: "MD.webp", logoElemento: "Fuego.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Tom Contented", equipo: "Instituto Mary Times", posicion: "Centrocampista", elemento: "Montaña", foto: "contented.webp", logoEquipo: "logo_mary_times.webp", logoPosicion: "MD.webp", logoElemento: "Tierra.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Joston Easton", equipo: "Instituto Mary Times", posicion: "Delantero", elemento: "Aire", foto: "easton.webp", logoEquipo: "logo_mary_times.webp", logoPosicion: "DL.webp", logoElemento: "Aire.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Spring Millpond", equipo: "Instituto Mary Times", posicion: "Delantero", elemento: "Aire", foto: "shark.webp", logoEquipo: "logo_mary_times.webp", logoPosicion: "DL.webp", logoElemento: "Aire.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Gaston Cooley", equipo: "Instituto Mary Times", posicion: "Portero", elemento: "Aire", foto: "cooley.webp", logoEquipo: "logo_mary_times.webp", logoPosicion: "PR.webp", logoElemento: "Aire.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Bevan Breakfast", equipo: "Instituto Mary Times", posicion: "Defensa", elemento: "Bosque", foto: "breakfast.webp", logoEquipo: "logo_mary_times.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Jack Griddle", equipo: "Instituto Mary Times", posicion: "Centrocampista", elemento: "Fuego", foto: "griddle.webp", logoEquipo: "logo_mary_times.webp", logoPosicion: "MD.webp", logoElemento: "Fuego.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Stan Andagi", equipo: "Instituto Mary Times", posicion: "Centrocampista", elemento: "Montaña", foto: "andagi.webp", logoEquipo: "logo_mary_times.webp", logoPosicion: "MD.webp", logoElemento: "Tierra.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Coral Talent", equipo: "Instituto Mary Times", posicion: "Delantero", elemento: "Aire", foto: "talent.webp", logoEquipo: "logo_mary_times.webp", logoPosicion: "DL.webp", logoElemento: "Aire.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Cam Mando", equipo: "Equipo de los Bosques", posicion: "Portero", elemento: "Montaña", foto: "mando.webp", logoEquipo: "logo_equipo_bosques.webp", logoPosicion: "PR.webp", logoElemento: "Tierra.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Harry Boufante", equipo: "Equipo de los Bosques", posicion: "Defensa", elemento: "Aire", foto: "boufante.webp", logoEquipo: "logo_equipo_bosques.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Todd Stuhl", equipo: "Equipo de los Bosques", posicion: "Defensa", elemento: "Aire", foto: "stuhl.webp", logoEquipo: "logo_equipo_bosques.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Aspen Blewit", equipo: "Equipo de los Bosques", posicion: "Defensa", elemento: "Bosque", foto: "blewit.webp", logoEquipo: "logo_equipo_bosques.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Marismus Oregon", equipo: "Equipo de los Bosques", posicion: "Defensa", elemento: "Fuego", foto: "oregon.webp", logoEquipo: "logo_equipo_bosques.webp", logoPosicion: "DF.webp", logoElemento: "Fuego.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Garjan Cypress", equipo: "Equipo de los Bosques", posicion: "Centrocampista", elemento: "Fuego", foto: "cypress.webp", logoEquipo: "logo_equipo_bosques.webp", logoPosicion: "MD.webp", logoElemento: "Fuego.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Judas Deathcap", equipo: "Equipo de los Bosques", posicion: "Centrocampista", elemento: "Bosque", foto: "deathcap.webp", logoEquipo: "logo_equipo_bosques.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Chase Faithfull", equipo: "Equipo de los Bosques", posicion: "Centrocampista", elemento: "Montaña", foto: "faithfull.webp", logoEquipo: "logo_equipo_bosques.webp", logoPosicion: "MD.webp", logoElemento: "Tierra.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Chris Ticker", equipo: "Equipo de los Bosques", posicion: "Delantero", elemento: "Aire", foto: "ticker.webp", logoEquipo: "logo_equipo_bosques.webp", logoPosicion: "DL.webp", logoElemento: "Aire.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Roy Daring", equipo: "Equipo de los Bosques", posicion: "Delantero", elemento: "Bosque", foto: "daring.webp", logoEquipo: "logo_equipo_bosques.webp", logoPosicion: "DL.webp", logoElemento: "Bosque.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Scaber Enoki", equipo: "Equipo de los Bosques", posicion: "Delantero", elemento: "Fuego", foto: "enoki.webp", logoEquipo: "logo_equipo_bosques.webp", logoPosicion: "DL.webp", logoElemento: "Fuego.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Grant Cook", equipo: "Prominence", posicion: "Portero", elemento: "Fuego", foto: "grent.webp", logoEquipo: "logo_prominence.webp", logoPosicion: "PR.webp", logoElemento: "Fuego.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Bonnie Sparks", equipo: "Prominence", posicion: "Defensa", elemento: "Bosque", foto: "baller.webp", logoEquipo: "logo_prominence.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Val Flamewood", equipo: "Prominence", posicion: "Defensa", elemento: "Fuego", foto: "balcke.webp", logoEquipo: "logo_prominence.webp", logoPosicion: "DF.webp", logoElemento: "Fuego.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Sean Ashford", equipo: "Prominence", posicion: "Defensa", elemento: "Bosque", foto: "seats.webp", logoEquipo: "logo_prominence.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Ben Blowton", equipo: "Prominence", posicion: "Centrocampista", elemento: "Fuego", foto: "bomber.webp", logoEquipo: "logo_prominence.webp", logoPosicion: "MD.webp", logoElemento: "Fuego.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Ethan Whitering", equipo: "Prominence", posicion: "Centrocampista", elemento: "Bosque", foto: "heat.webp", logoEquipo: "logo_prominence.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Brenda Firequest", equipo: "Prominence", posicion: "Centrocampista", elemento: "Fuego", foto: "lean.webp", logoEquipo: "logo_prominence.webp", logoPosicion: "MD.webp", logoElemento: "Fuego.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Sam Bournes", equipo: "Prominence", posicion: "Centrocampista", elemento: "Bosque", foto: "bountine.webp", logoEquipo: "logo_prominence.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Jim Flareson", equipo: "Prominence", posicion: "Delantero", elemento: "Fuego", foto: "sidern.webp", logoEquipo: "logo_prominence.webp", logoPosicion: "DL.webp", logoElemento: "Fuego.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Claude Beacons", equipo: "Prominence", posicion: "Delantero", elemento: "Fuego", foto: "torch.webp", logoEquipo: "logo_prominence.webp", logoPosicion: "DL.webp", logoElemento: "Fuego.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Nigel August", equipo: "Prominence", posicion: "Delantero", elemento: "Bosque", foto: "neppten.webp", logoEquipo: "logo_prominence.webp", logoPosicion: "DL.webp", logoElemento: "Bosque.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Rowan Beltzer", equipo: "Royal Academy Redux", posicion: "Defensa", elemento: "Aire", foto: "beltzer.webp", logoEquipo: "logo_royal_redux.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Blade Healen", equipo: "Royal Academy Redux", posicion: "Defensa", elemento: "Montaña", foto: "healen.webp", logoEquipo: "logo_royal_redux.webp", logoPosicion: "DF.webp", logoElemento: "Tierra.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Argie Bargie", equipo: "Royal Academy Redux", posicion: "Defensa", elemento: "Bosque", foto: "bargie.webp", logoEquipo: "logo_royal_redux.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Lee Bamboo", equipo: "Royal Academy Redux", posicion: "Defensa", elemento: "Fuego", foto: "bamboo.webp", logoEquipo: "logo_royal_redux.webp", logoPosicion: "DF.webp", logoElemento: "Fuego.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Eton Messer", equipo: "Royal Academy Redux", posicion: "Centrocampista", elemento: "Bosque", foto: "messer.webp", logoEquipo: "logo_royal_redux.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Jonah Spark", equipo: "Royal Academy Redux", posicion: "Centrocampista", elemento: "Montaña", foto: "spark.webp", logoEquipo: "logo_royal_redux.webp", logoPosicion: "MD.webp", logoElemento: "Tierra.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Sue Sparrow", equipo: "Royal Academy Redux", posicion: "Centrocampista", elemento: "Aire", foto: "sparrow.webp", logoEquipo: "logo_royal_redux.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Riley Jamm", equipo: "Royal Academy Redux", posicion: "Delantero", elemento: "Bosque", foto: "jamm.webp", logoEquipo: "logo_royal_redux.webp", logoPosicion: "DL.webp", logoElemento: "Bosque.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Caleb Stonewall", equipo: "Royal Academy Redux", posicion: "Centrocampista", elemento: "Fuego", foto: "caleb.webp", logoEquipo: "logo_royal_redux.webp", logoPosicion: "MD.webp", logoElemento: "Fuego.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Jimbo Cellar", equipo: "Royal Academy Redux", posicion: "Portero", elemento: "Bosque", foto: "cellar.webp", logoEquipo: "logo_royal_redux.webp", logoPosicion: "PR.webp", logoElemento: "Bosque.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Zenn Wildhorse", equipo: "Royal Academy Redux", posicion: "Delantero", elemento: "Aire", foto: "wildhorse.webp", logoEquipo: "logo_royal_redux.webp", logoPosicion: "DL.webp", logoElemento: "Aire.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Dawson Little", equipo: "Royal Academy Redux", posicion: "Defensa", elemento: "Aire", foto: "little.webp", logoEquipo: "logo_royal_redux.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Cosimo Beck", equipo: "Royal Academy Redux", posicion: "Centrocampista", elemento: "Bosque", foto: "beck.webp", logoEquipo: "logo_royal_redux.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Maston Color", equipo: "Royal Academy Redux", posicion: "Centrocampista", elemento: "Montaña", foto: "color.webp", logoEquipo: "logo_royal_redux.webp", logoPosicion: "MD.webp", logoElemento: "Tierra.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Ken Ironwall", equipo: "Servicio Secreto", posicion: "Portero", elemento: "Montaña", foto: "ironwall.webp", logoEquipo: "logo_servicio_secreto.webp", logoPosicion: "PR.webp", logoElemento: "Tierra.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Timothy Western", equipo: "Servicio Secreto", posicion: "Defensa", elemento: "Aire", foto: "western.webp", logoEquipo: "logo_servicio_secreto.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Wallace Hammond", equipo: "Servicio Secreto", posicion: "Defensa", elemento: "Aire", foto: "hammond.webp", logoEquipo: "logo_servicio_secreto.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Shirley Stevens", equipo: "Servicio Secreto", posicion: "Defensa", elemento: "Bosque", foto: "stevens.webp", logoEquipo: "logo_servicio_secreto.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Ian Smith", equipo: "Servicio Secreto", posicion: "Defensa", elemento: "Bosque", foto: "smith.webp", logoEquipo: "logo_servicio_secreto.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Taylor Firepool", equipo: "Servicio Secreto", posicion: "Centrocampista", elemento: "Aire", foto: "firepool.webp", logoEquipo: "logo_servicio_secreto.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Marge Fielding", equipo: "Servicio Secreto", posicion: "Centrocampista", elemento: "Aire", foto: "agente_m.webp", logoEquipo: "logo_servicio_secreto.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Marshall Firsthand", equipo: "Servicio Secreto", posicion: "Centrocampista", elemento: "Bosque", foto: "firsthand.webp", logoEquipo: "logo_servicio_secreto.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Holly Mirror", equipo: "Servicio Secreto", posicion: "Delantero", elemento: "Fuego", foto: "mirror.webp", logoEquipo: "logo_servicio_secreto.webp", logoPosicion: "DL.webp", logoElemento: "Fuego.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Victoria Vanguard", equipo: "Servicio Secreto", posicion: "Centrocampista", elemento: "Aire", foto: "tori.webp", logoEquipo: "logo_servicio_secreto.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Joe Kenneddy", equipo: "Servicio Secreto", posicion: "Delantero", elemento: "Montaña", foto: "kenneddy.webp", logoEquipo: "logo_servicio_secreto.webp", logoPosicion: "DL.webp", logoElemento: "Tierra.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Ian Sights", equipo: "Servicio Secreto", posicion: "Portero", elemento: "Montaña", foto: "sights.webp", logoEquipo: "logo_servicio_secreto.webp", logoPosicion: "PR.webp", logoElemento: "Tierra.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Greene Beray", equipo: "Servicio Secreto", posicion: "Defensa", elemento: "Aire", foto: "beray.webp", logoEquipo: "logo_servicio_secreto.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Ryan Tappin", equipo: "Servicio Secreto", posicion: "Centrocampista", elemento: "Bosque", foto: "tappin.webp", logoEquipo: "logo_servicio_secreto.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Linda Shadey", equipo: "Servicio Secreto", posicion: "Delantero", elemento: "Aire", foto: "shadey.webp", logoEquipo: "logo_servicio_secreto.webp", logoPosicion: "DL.webp", logoElemento: "Aire.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Sid Safehouse", equipo: "Servicio Secreto", posicion: "Defensa", elemento: "Fuego", foto: "safehouse.webp", logoEquipo: "logo_servicio_secreto.webp", logoPosicion: "DF.webp", logoElemento: "Fuego.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Gordon Star", equipo: "Tormenta de Géminis", posicion: "Portero", elemento: "Bosque", foto: "galileo.webp", logoEquipo: "logo_tormenta_geminis.webp", logoPosicion: "PR.webp", logoElemento: "Bosque.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Connor Shuttle", equipo: "Tormenta de Géminis", posicion: "Defensa", elemento: "Aire", foto: "coral.webp", logoEquipo: "logo_tormenta_geminis.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Jim Landing", equipo: "Tormenta de Géminis", posicion: "Defensa", elemento: "Fuego", foto: "gigs.webp", logoEquipo: "logo_tormenta_geminis.webp", logoPosicion: "DF.webp", logoElemento: "Fuego.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Grant Icewater", equipo: "Tormenta de Géminis", posicion: "Defensa", elemento: "Montaña", foto: "ganymede.webp", logoEquipo: "logo_tormenta_geminis.webp", logoPosicion: "DF.webp", logoElemento: "Tierra.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Charles Riverboat", equipo: "Tormenta de Géminis", posicion: "Defensa", elemento: "Fuego", foto: "charon.webp", logoEquipo: "logo_tormenta_geminis.webp", logoPosicion: "DF.webp", logoElemento: "Fuego.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Pat Box", equipo: "Tormenta de Géminis", posicion: "Centrocampista", elemento: "Aire", foto: "pandora.webp", logoEquipo: "logo_tormenta_geminis.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Gregory Saturn", equipo: "Tormenta de Géminis", posicion: "Centrocampista", elemento: "Montaña", foto: "grengo.webp", logoEquipo: "logo_tormenta_geminis.webp", logoPosicion: "MD.webp", logoElemento: "Tierra.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Izzy Jupiter", equipo: "Tormenta de Géminis", posicion: "Centrocampista", elemento: "Fuego", foto: "io.webp", logoEquipo: "logo_tormenta_geminis.webp", logoPosicion: "MD.webp", logoElemento: "Fuego.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Rhona Countdown", equipo: "Tormenta de Géminis", posicion: "Delantero", elemento: "Bosque", foto: "rihm.webp", logoEquipo: "logo_tormenta_geminis.webp", logoPosicion: "DL.webp", logoElemento: "Bosque.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Dylan Bluemoon", equipo: "Tormenta de Géminis", posicion: "Delantero", elemento: "Bosque", foto: "diam.webp", logoEquipo: "logo_tormenta_geminis.webp", logoPosicion: "DL.webp", logoElemento: "Bosque.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Daisy Fields", equipo: "Triple C", posicion: "Portero", elemento: "Fuego", foto: "daisy.webp", logoEquipo: "logo_triple_c.webp", logoPosicion: "PR.webp", logoElemento: "Fuego.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Alexia Sand", equipo: "Triple C", posicion: "Defensa", elemento: "Bosque", foto: "sand.webp", logoEquipo: "logo_triple_c.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Hellen Hearth", equipo: "Triple C", posicion: "Defensa", elemento: "Bosque", foto: "earth.webp", logoEquipo: "logo_triple_c.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Rose Pinkpetal", equipo: "Triple C", posicion: "Defensa", elemento: "Bosque", foto: "pinkpetal.webp", logoEquipo: "logo_triple_c.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Esther Greenland", equipo: "Triple C", posicion: "Defensa", elemento: "Fuego", foto: "greenland.webp", logoEquipo: "logo_triple_c.webp", logoPosicion: "DF.webp", logoElemento: "Fuego.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Bela Bluebells", equipo: "Triple C", posicion: "Centrocampista", elemento: "Aire", foto: "bluebells.webp", logoEquipo: "logo_triple_c.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Natalie Sunrise", equipo: "Triple C", posicion: "Centrocampista", elemento: "Bosque", foto: "sunrise.webp", logoEquipo: "logo_triple_c.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Hillary Bush", equipo: "Triple C", posicion: "Centrocampista", elemento: "Bosque", foto: "bush.webp", logoEquipo: "logo_triple_c.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Mary Moor", equipo: "Triple C", posicion: "Delantero", elemento: "Montaña", foto: "moor.webp", logoEquipo: "logo_triple_c.webp", logoPosicion: "DL.webp", logoElemento: "Tierra.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Suzette Hartland", equipo: "Triple C", posicion: "Delantero", elemento: "Bosque", foto: "sue.webp", logoEquipo: "logo_triple_c.webp", logoPosicion: "DL.webp", logoElemento: "Bosque.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Lily Willow", equipo: "Triple C", posicion: "Delantero", elemento: "Bosque", foto: "willow.webp", logoEquipo: "logo_triple_c.webp", logoPosicion: "DL.webp", logoElemento: "Bosque.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Dell Closeout", equipo: "Triple C", posicion: "Portero", elemento: "Aire", foto: "closeout.webp", logoEquipo: "logo_triple_c.webp", logoPosicion: "PR.webp", logoElemento: "Aire.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Amy Spires", equipo: "Triple C", posicion: "Defensa", elemento: "Bosque", foto: "spires.webp", logoEquipo: "logo_triple_c.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Peony Cash", equipo: "Triple C", posicion: "Centrocampista", elemento: "Fuego", foto: "cash.webp", logoEquipo: "logo_triple_c.webp", logoPosicion: "MD.webp", logoElemento: "Fuego.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Gayle Revel", equipo: "Triple C", posicion: "Centrocampista", elemento: "Bosque", foto: "revel.webp", logoEquipo: "logo_triple_c.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Janine Brook", equipo: "Triple C", posicion: "Portero", elemento: "Fuego", foto: "brook.webp", logoEquipo: "logo_triple_c.webp", logoPosicion: "PR.webp", logoElemento: "Fuego.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Craven Kenville", equipo: "Épsilon", posicion: "Defensa", elemento: "Fuego", foto: "kenville.webp", logoEquipo: "logo_epsilon.webp", logoPosicion: "DF.webp", logoElemento: "Fuego.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Anna Mole", equipo: "Épsilon", posicion: "Defensa", elemento: "Bosque", foto: "mole.webp", logoEquipo: "logo_epsilon.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Kayson Wattever", equipo: "Épsilon", posicion: "Defensa", elemento: "Aire", foto: "kayson.webp", logoEquipo: "logo_epsilon.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Chris Tytan", equipo: "Épsilon", posicion: "Defensa", elemento: "Montaña", foto: "tytan.webp", logoEquipo: "logo_epsilon.webp", logoPosicion: "DF.webp", logoElemento: "Tierra.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Mads Hatter", equipo: "Épsilon", posicion: "Centrocampista", elemento: "Fuego", foto: "fedora.webp", logoEquipo: "logo_epsilon.webp", logoPosicion: "MD.webp", logoElemento: "Fuego.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Karen Ripton", equipo: "Épsilon", posicion: "Centrocampista", elemento: "Aire", foto: "krypto.webp", logoEquipo: "logo_epsilon.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Yakker Plantsworm", equipo: "Épsilon", posicion: "Centrocampista", elemento: "Bosque", foto: "sworm.webp", logoEquipo: "logo_epsilon.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Carrie McCuring", equipo: "Épsilon", posicion: "Delantero", elemento: "Aire", foto: "mercury.webp", logoEquipo: "logo_epsilon.webp", logoPosicion: "DL.webp", logoElemento: "Aire.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Ronny Metcalf", equipo: "Épsilon", posicion: "Centrocampista", elemento: "Aire", foto: "metron.webp", logoEquipo: "logo_epsilon.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
    { nombre: "Zeke Valanche", equipo: "Épsilon", posicion: "Delantero", elemento: "Aire", foto: "zell.webp", logoEquipo: "logo_epsilon.webp", logoPosicion: "DL.webp", logoElemento: "Aire.webp", saga: "IE2", logoSaga: "saga_ie2.webp" },
       // --- BIG WAVES (IE3) ---
    { nombre: "Gene Whalon", equipo: "Big Waves", posicion: "Portero", elemento: "Aire", foto: "whalon.webp", logoEquipo: "logo_bigwaves.webp", logoPosicion: "PR.webp", logoElemento: "Aire.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "David Waterman", equipo: "Big Waves", posicion: "Defensa", elemento: "Aire", foto: "waterman.webp", logoEquipo: "logo_bigwaves.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Sonny Shore", equipo: "Big Waves", posicion: "Defensa", elemento: "Fuego", foto: "shore.webp", logoEquipo: "logo_bigwaves.webp", logoPosicion: "DF.webp", logoElemento: "Fuego.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Kjell Snapper", equipo: "Big Waves", posicion: "Defensa", elemento: "Bosque", foto: "snapper.webp", logoEquipo: "logo_bigwaves.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Ken Crackham", equipo: "Big Waves", posicion: "Defensa", elemento: "Bosque", foto: "crackham.webp", logoEquipo: "logo_bigwaves.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Shawn Princeton", equipo: "Big Waves", posicion: "Centrocampista", elemento: "Fuego", foto: "princeton.webp", logoEquipo: "logo_bigwaves.webp", logoPosicion: "MD.webp", logoElemento: "Fuego.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Matt Fischer", equipo: "Big Waves", posicion: "Centrocampista", elemento: "Fuego", foto: "fischer.webp", logoEquipo: "logo_bigwaves.webp", logoPosicion: "MD.webp", logoElemento: "Fuego.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Hank Tennyson", equipo: "Big Waves", posicion: "Centrocampista", elemento: "Aire", foto: "tennyson.webp", logoEquipo: "logo_bigwaves.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Dolph Hensen", equipo: "Big Waves", posicion: "Centrocampista", elemento: "Aire", foto: "hensen.webp", logoEquipo: "logo_bigwaves.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Hamilton Reith", equipo: "Big Waves", posicion: "Delantero", elemento: "Bosque", foto: "reith.webp", logoEquipo: "logo_bigwaves.webp", logoPosicion: "DL.webp", logoElemento: "Bosque.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Joe Dawes", equipo: "Big Waves", posicion: "Delantero", elemento: "Fuego", foto: "dawes.webp", logoEquipo: "logo_bigwaves.webp", logoPosicion: "DL.webp", logoElemento: "Fuego.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Quincy Horace", equipo: "Big Waves", posicion: "Portero", elemento: "Bosque", foto: "horace.webp", logoEquipo: "logo_bigwaves.webp", logoPosicion: "PR.webp", logoElemento: "Bosque.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Holly Summers", equipo: "Big Waves", posicion: "Centrocampista", elemento: "Fuego", foto: "summers.webp", logoEquipo: "logo_bigwaves.webp", logoPosicion: "MD.webp", logoElemento: "Fuego.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Derek Rabson", equipo: "Big Waves", posicion: "Centrocampista", elemento: "Montaña", foto: "rabson.webp", logoEquipo: "logo_bigwaves.webp", logoPosicion: "MD.webp", logoElemento: "Montaña.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Barack Daniels", equipo: "Big Waves", posicion: "Defensa", elemento: "Aire", foto: "daniels.webp", logoEquipo: "logo_bigwaves.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Bruce Marlin", equipo: "Big Waves", posicion: "Delantero", elemento: "Fuego", foto: "marlin.webp", logoEquipo: "logo_bigwaves.webp", logoPosicion: "DL.webp", logoElemento: "Fuego.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    // --- BROCKEN BRIGADE (IE3) ---
    { nombre: "Thorsten Welger", equipo: "Brocken Brigade", posicion: "Portero", elemento: "Bosque", foto: "welger.webp", logoEquipo: "logo_brocken.webp", logoPosicion: "PR.webp", logoElemento: "Bosque.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Alexander Hausen", equipo: "Brocken Brigade", posicion: "Defensa", elemento: "Fuego", foto: "hausen.webp", logoEquipo: "logo_brocken.webp", logoPosicion: "DF.webp", logoElemento: "Fuego.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Heinrich Farber", equipo: "Brocken Brigade", posicion: "Defensa", elemento: "Aire", foto: "farber.webp", logoEquipo: "logo_brocken.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Kurt Zawel", equipo: "Brocken Brigade", posicion: "Defensa", elemento: "Bosque", foto: "zawel.webp", logoEquipo: "logo_brocken.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Lukas Schmidt", equipo: "Brocken Brigade", posicion: "Defensa", elemento: "Montaña", foto: "schmidt.webp", logoEquipo: "logo_brocken.webp", logoPosicion: "DF.webp", logoElemento: "Montaña.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Theodor Ulrich", equipo: "Brocken Brigade", posicion: "Centrocampista", elemento: "Montaña", foto: "ulrich.webp", logoEquipo: "logo_brocken.webp", logoPosicion: "MD.webp", logoElemento: "Montaña.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Jan Oster", equipo: "Brocken Brigade", posicion: "Centrocampista", elemento: "Bosque", foto: "oster.webp", logoEquipo: "logo_brocken.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Niklas Kuster", equipo: "Brocken Brigade", posicion: "Centrocampista", elemento: "Bosque", foto: "kuster.webp", logoEquipo: "logo_brocken.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Jonas Polk", equipo: "Brocken Brigade", posicion: "Centrocampista", elemento: "Aire", foto: "polk.webp", logoEquipo: "logo_brocken.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Maximilian Müller", equipo: "Brocken Brigade", posicion: "Delantero", elemento: "Aire", foto: "muller.webp", logoEquipo: "logo_brocken.webp", logoPosicion: "DL.webp", logoElemento: "Aire.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Peter Naumann", equipo: "Brocken Brigade", posicion: "Delantero", elemento: "Fuego", foto: "naumann.webp", logoEquipo: "logo_brocken.webp", logoPosicion: "DL.webp", logoElemento: "Fuego.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Gerhard Enders", equipo: "Brocken Brigade", posicion: "Portero", elemento: "Aire", foto: "enders.webp", logoEquipo: "logo_brocken.webp", logoPosicion: "PR.webp", logoElemento: "Aire.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Erwin Völz", equipo: "Brocken Brigade", posicion: "Delantero", elemento: "Montaña", foto: "volz.webp", logoEquipo: "logo_brocken.webp", logoPosicion: "DL.webp", logoElemento: "Montaña.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Jens Hoffman", equipo: "Brocken Brigade", posicion: "Delantero", elemento: "Bosque", foto: "hoffman.webp", logoEquipo: "logo_brocken.webp", logoPosicion: "DL.webp", logoElemento: "Bosque.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Ernst Fliender", equipo: "Brocken Brigade", posicion: "Centrocampista", elemento: "Fuego", foto: "fliender.webp", logoEquipo: "logo_brocken.webp", logoPosicion: "MD.webp", logoElemento: "Fuego.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Emmanuel Ewerz", equipo: "Brocken Brigade", posicion: "Defensa", elemento: "Aire", foto: "ewerz.webp", logoEquipo: "logo_brocken.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    // --- THE GREAT HORN (IE3) ---
    { nombre: "Zolani Baloi", equipo: "The Great Horn", posicion: "Portero", elemento: "Montaña", foto: "baloi.webp", logoEquipo: "logo_greathorn.webp", logoPosicion: "PR.webp", logoElemento: "Montaña.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Dakarai Furman", equipo: "The Great Horn", posicion: "Defensa", elemento: "Fuego", foto: "furman.webp", logoEquipo: "logo_greathorn.webp", logoPosicion: "DF.webp", logoElemento: "Fuego.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Jake Fana", equipo: "The Great Horn", posicion: "Defensa", elemento: "Fuego", foto: "fana.webp", logoEquipo: "logo_greathorn.webp", logoPosicion: "DF.webp", logoElemento: "Fuego.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Masego Molelo", equipo: "The Great Horn", posicion: "Defensa", elemento: "Bosque", foto: "molelo.webp", logoEquipo: "logo_greathorn.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Cassius Tobler", equipo: "The Great Horn", posicion: "Defensa", elemento: "Bosque", foto: "tobler.webp", logoEquipo: "logo_greathorn.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Anton Nortje", equipo: "The Great Horn", posicion: "Centrocampista", elemento: "Montaña", foto: "nortje.webp", logoEquipo: "logo_greathorn.webp", logoPosicion: "MD.webp", logoElemento: "Montaña.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Adam Marunga", equipo: "The Great Horn", posicion: "Centrocampista", elemento: "Aire", foto: "marunga.webp", logoEquipo: "logo_greathorn.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Siyabonga Mahlangu", equipo: "The Great Horn", posicion: "Centrocampista", elemento: "Fuego", foto: "mahlangu.webp", logoEquipo: "logo_greathorn.webp", logoPosicion: "MD.webp", logoElemento: "Fuego.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Ines", equipo: "The Great Horn", posicion: "Centrocampista", elemento: "Aire", foto: "ines.webp", logoEquipo: "logo_greathorn.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Nathan Tswane", equipo: "The Great Horn", posicion: "Delantero", elemento: "Aire", foto: "tswane.webp", logoEquipo: "logo_greathorn.webp", logoPosicion: "DL.webp", logoElemento: "Aire.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Melisizwe Zamani", equipo: "The Great Horn", posicion: "Delantero", elemento: "Fuego", foto: "zamani.webp", logoEquipo: "logo_greathorn.webp", logoPosicion: "DL.webp", logoElemento: "Fuego.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Kennedy McCarthy", equipo: "The Great Horn", posicion: "Defensa", elemento: "Bosque", foto: "mccarthy.webp", logoEquipo: "logo_greathorn.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Moeneeb Booysen", equipo: "The Great Horn", posicion: "Defensa", elemento: "Bosque", foto: "booysen.webp", logoEquipo: "logo_greathorn.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Herschel De Villiers", equipo: "The Great Horn", posicion: "Delantero", elemento: "Fuego", foto: "devilliers.webp", logoEquipo: "logo_greathorn.webp", logoPosicion: "DL.webp", logoElemento: "Fuego.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Hugh Makebe", equipo: "The Great Horn", posicion: "Portero", elemento: "Montaña", foto: "makebe.webp", logoEquipo: "logo_greathorn.webp", logoPosicion: "PR.webp", logoElemento: "Montaña.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Themba Sepeng", equipo: "The Great Horn", posicion: "Centrocampista", elemento: "Fuego", foto: "sepeng.webp", logoEquipo: "logo_greathorn.webp", logoPosicion: "MD.webp", logoElemento: "Fuego.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    // --- EQUIPO DEMONIO (IE3) ---
    { nombre: "Astaroth", equipo: "Equipo Demonio", posicion: "Portero", elemento: "Fuego", foto: "astaroth.webp", logoEquipo: "logo_demonio.webp", logoPosicion: "PR.webp", logoElemento: "Fuego.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Rubú", equipo: "Equipo Demonio", posicion: "Defensa", elemento: "Montaña", foto: "rubu.webp", logoEquipo: "logo_demonio.webp", logoPosicion: "DF.webp", logoElemento: "Montaña.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Agor", equipo: "Equipo Demonio", posicion: "Defensa", elemento: "Aire", foto: "agor.webp", logoEquipo: "logo_demonio.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Hebimos", equipo: "Equipo Demonio", posicion: "Defensa", elemento: "Bosque", foto: "hebimos.webp", logoEquipo: "logo_demonio.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Belal", equipo: "Equipo Demonio", posicion: "Defensa", elemento: "Aire", foto: "belal.webp", logoEquipo: "logo_demonio.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Malphas", equipo: "Equipo Demonio", posicion: "Centrocampista", elemento: "Aire", foto: "malphas.webp", logoEquipo: "logo_demonio.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Gorja", equipo: "Equipo Demonio", posicion: "Centrocampista", elemento: "Montaña", foto: "gorja.webp", logoEquipo: "logo_demonio.webp", logoPosicion: "MD.webp", logoElemento: "Montaña.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Arakuné", equipo: "Equipo Demonio", posicion: "Centrocampista", elemento: "Fuego", foto: "arakune.webp", logoEquipo: "logo_demonio.webp", logoPosicion: "MD.webp", logoElemento: "Fuego.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Borba", equipo: "Equipo Demonio", posicion: "Centrocampista", elemento: "Fuego", foto: "borba.webp", logoEquipo: "logo_demonio.webp", logoPosicion: "MD.webp", logoElemento: "Fuego.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Zanos", equipo: "Equipo Demonio", posicion: "Delantero", elemento: "Bosque", foto: "zanos.webp", logoEquipo: "logo_demonio.webp", logoPosicion: "DL.webp", logoElemento: "Bosque.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Destra", equipo: "Equipo Demonio", posicion: "Delantero", elemento: "Montaña", foto: "destra.webp", logoEquipo: "logo_demonio.webp", logoPosicion: "DL.webp", logoElemento: "Montaña.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
       // --- DRAGONES DE FUEGO (IE3) ---
    { nombre: "Jang Cho", equipo: "Dragones de Fuego", posicion: "Portero", elemento: "Bosque", foto: "jang.webp", logoEquipo: "logo_dragones.webp", logoPosicion: "PR.webp", logoElemento: "Bosque.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Umi Wang", equipo: "Dragones de Fuego", posicion: "Defensa", elemento: "Aire", foto: "wang.webp", logoEquipo: "logo_dragones.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Doyo Hong", equipo: "Dragones de Fuego", posicion: "Defensa", elemento: "Aire", foto: "hong.webp", logoEquipo: "logo_dragones.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Minho Cho", equipo: "Dragones de Fuego", posicion: "Defensa", elemento: "Fuego", foto: "minho.webp", logoEquipo: "logo_dragones.webp", logoPosicion: "DF.webp", logoElemento: "Fuego.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Songwan Ko", equipo: "Dragones de Fuego", posicion: "Defensa", elemento: "Bosque", foto: "ko.webp", logoEquipo: "logo_dragones.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Changsu Choi", equipo: "Dragones de Fuego", posicion: "Centrocampista", elemento: "Fuego", foto: "choi.webp", logoEquipo: "logo_dragones.webp", logoPosicion: "MD.webp", logoElemento: "Fuego.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Pekyong Park", equipo: "Dragones de Fuego", posicion: "Centrocampista", elemento: "Montaña", foto: "park.webp", logoEquipo: "logo_dragones.webp", logoPosicion: "MD.webp", logoElemento: "Montaña.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Enyong Kim", equipo: "Dragones de Fuego", posicion: "Centrocampista", elemento: "Montaña", foto: "kim.webp", logoEquipo: "logo_dragones.webp", logoPosicion: "MD.webp", logoElemento: "Montaña.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Chi-Won Ho", equipo: "Dragones de Fuego", posicion: "Portero", elemento: "Aire", foto: "ho.webp", logoEquipo: "logo_dragones.webp", logoPosicion: "PR.webp", logoElemento: "Aire.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Dong-Hyun Seul", equipo: "Dragones de Fuego", posicion: "Defensa", elemento: "Fuego", foto: "seul.webp", logoEquipo: "logo_dragones.webp", logoPosicion: "DF.webp", logoElemento: "Fuego.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Jung-Hoon Yi", equipo: "Dragones de Fuego", posicion: "Centrocampista", elemento: "Bosque", foto: "yi.webp", logoEquipo: "logo_dragones.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Sung-Jin Noh", equipo: "Dragones de Fuego", posicion: "Delantero", elemento: "Montaña", foto: "noh.webp", logoEquipo: "logo_dragones.webp", logoPosicion: "DL.webp", logoElemento: "Montaña.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Joon-Ho Ja", equipo: "Dragones de Fuego", posicion: "Centrocampista", elemento: "Montaña", foto: "ja.webp", logoEquipo: "logo_dragones.webp", logoPosicion: "MD.webp", logoElemento: "Montaña.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    // --- EQUIPO D (IE3) ---
    { nombre: "Indigo Lazuli", equipo: "Equipo D", posicion: "Portero", elemento: "Montaña", foto: "lazuli.webp", logoEquipo: "logo_equipod.webp", logoPosicion: "PR.webp", logoElemento: "Montaña.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Rosseo Diamante", equipo: "Equipo D", posicion: "Defensa", elemento: "Fuego", foto: "diamante.webp", logoEquipo: "logo_equipod.webp", logoPosicion: "DF.webp", logoElemento: "Fuego.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Azubel Turchese", equipo: "Equipo D", posicion: "Defensa", elemento: "Aire", foto: "turchese.webp", logoEquipo: "logo_equipod.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Nereo Agata", equipo: "Equipo D", posicion: "Defensa", elemento: "Montaña", foto: "agata.webp", logoEquipo: "logo_equipod.webp", logoPosicion: "DF.webp", logoElemento: "Montaña.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Azzuro Zaffiro", equipo: "Equipo D", posicion: "Defensa", elemento: "Aire", foto: "zaffiro.webp", logoEquipo: "logo_equipod.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Berdeo Smeraldo", equipo: "Equipo D", posicion: "Centrocampista", elemento: "Bosque", foto: "smeraldo.webp", logoEquipo: "logo_equipod.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Rosso Granato", equipo: "Equipo D", posicion: "Centrocampista", elemento: "Montaña", foto: "granato.webp", logoEquipo: "logo_equipod.webp", logoPosicion: "MD.webp", logoElemento: "Montaña.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Giallo Topazio", equipo: "Equipo D", posicion: "Centrocampista", elemento: "Montaña", foto: "topazio.webp", logoEquipo: "logo_equipod.webp", logoPosicion: "MD.webp", logoElemento: "Montaña.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Vittorio Amatista", equipo: "Equipo D", posicion: "Delantero", elemento: "Aire", foto: "amatista.webp", logoEquipo: "logo_equipod.webp", logoPosicion: "DL.webp", logoElemento: "Aire.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Julio Acuto", equipo: "Equipo D", posicion: "Centrocampista", elemento: "Fuego", foto: "acuto.webp", logoEquipo: "logo_equipod.webp", logoPosicion: "MD.webp", logoElemento: "Fuego.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Bianco Perla", equipo: "Equipo D", posicion: "Delantero", elemento: "Montaña", foto: "perla.webp", logoEquipo: "logo_equipod.webp", logoPosicion: "DL.webp", logoElemento: "Montaña.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Grigio Quarzo", equipo: "Equipo D", posicion: "Portero", elemento: "Bosque", foto: "quarzo.webp", logoEquipo: "logo_equipod.webp", logoPosicion: "PR.webp", logoElemento: "Bosque.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Pardo Berillo", equipo: "Equipo D", posicion: "Defensa", elemento: "Bosque", foto: "berillo.webp", logoEquipo: "logo_equipod.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Marrone Corniola", equipo: "Equipo D", posicion: "Centrocampista", elemento: "Montaña", foto: "corniola.webp", logoEquipo: "logo_equipod.webp", logoPosicion: "MD.webp", logoElemento: "Montaña.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Amaranto Rubino", equipo: "Equipo D", posicion: "Centrocampista", elemento: "Fuego", foto: "rubino.webp", logoEquipo: "logo_equipod.webp", logoPosicion: "MD.webp", logoElemento: "Fuego.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Avorio Opale", equipo: "Equipo D", posicion: "Delantero", elemento: "Bosque", foto: "opale.webp", logoEquipo: "logo_equipod.webp", logoPosicion: "DL.webp", logoElemento: "Bosque.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    // --- ROSE GRIFFON (IE3) ---
    { nombre: "Roger Pialat", equipo: "Rose Griffon", posicion: "Portero", elemento: "Bosque", foto: "pialat.webp", logoEquipo: "logo_rosegriffon.webp", logoPosicion: "PR.webp", logoElemento: "Bosque.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Pierre Godin", equipo: "Rose Griffon", posicion: "Defensa", elemento: "Aire", foto: "godin.webp", logoEquipo: "logo_rosegriffon.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Michaël Aron", equipo: "Rose Griffon", posicion: "Defensa", elemento: "Bosque", foto: "aron.webp", logoEquipo: "logo_rosegriffon.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Francis Poujol", equipo: "Rose Griffon", posicion: "Defensa", elemento: "Aire", foto: "poujol.webp", logoEquipo: "logo_rosegriffon.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Kevin Pinot", equipo: "Rose Griffon", posicion: "Defensa", elemento: "Fuego", foto: "pinot.webp", logoEquipo: "logo_rosegriffon.webp", logoPosicion: "DF.webp", logoElemento: "Fuego.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Roland Perec", equipo: "Rose Griffon", posicion: "Centrocampista", elemento: "Bosque", foto: "perec.webp", logoEquipo: "logo_rosegriffon.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Romuald Huysmans", equipo: "Rose Griffon", posicion: "Centrocampista", elemento: "Aire", foto: "huysmans.webp", logoEquipo: "logo_rosegriffon.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Laurent Hinault", equipo: "Rose Griffon", posicion: "Centrocampista", elemento: "Fuego", foto: "hinault.webp", logoEquipo: "logo_rosegriffon.webp", logoPosicion: "MD.webp", logoElemento: "Fuego.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Julien Rousseau", equipo: "Rose Griffon", posicion: "Centrocampista", elemento: "Montaña", foto: "rousseau.webp", logoEquipo: "logo_rosegriffon.webp", logoPosicion: "MD.webp", logoElemento: "Montaña.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Jerome Hervaud", equipo: "Rose Griffon", posicion: "Delantero", elemento: "Fuego", foto: "hervaud.webp", logoEquipo: "logo_rosegriffon.webp", logoPosicion: "DL.webp", logoElemento: "Fuego.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Alain Favreau", equipo: "Rose Griffon", posicion: "Delantero", elemento: "Fuego", foto: "favreau.webp", logoEquipo: "logo_rosegriffon.webp", logoPosicion: "DL.webp", logoElemento: "Fuego.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Émile Lazare", equipo: "Rose Griffon", posicion: "Portero", elemento: "Montaña", foto: "lazare.webp", logoEquipo: "logo_rosegriffon.webp", logoPosicion: "PR.webp", logoElemento: "Montaña.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "André Pinson", equipo: "Rose Griffon", posicion: "Defensa", elemento: "Fuego", foto: "pinson.webp", logoEquipo: "logo_rosegriffon.webp", logoPosicion: "DF.webp", logoElemento: "Fuego.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Jean Gutain", equipo: "Rose Griffon", posicion: "Defensa", elemento: "Bosque", foto: "gutain.webp", logoEquipo: "logo_rosegriffon.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Claude Moreau", equipo: "Rose Griffon", posicion: "Centrocampista", elemento: "Aire", foto: "moreau.webp", logoEquipo: "logo_rosegriffon.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Michel Morland", equipo: "Rose Griffon", posicion: "Delantero", elemento: "Aire", foto: "morland.webp", logoEquipo: "logo_rosegriffon.webp", logoPosicion: "DL.webp", logoElemento: "Aire.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    // --- INAZUMA JAPÓN (NUEVOS IE3) ---
    { nombre: "Archer Hawkins", equipo: "Inazuma Japón", posicion: "Defensa", elemento: "Aire", foto: "archer.webp", logoEquipo: "logo_inazumajapon.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Austin Hobbes", equipo: "Inazuma Japón", posicion: "Delantero", elemento: "Bosque", foto: "austin.webp", logoEquipo: "logo_inazumajapon.webp", logoPosicion: "DL.webp", logoElemento: "Bosque.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Thor Stoutberg", equipo: "Inazuma Japón", posicion: "Defensa", elemento: "Aire", foto: "thor.webp", logoEquipo: "logo_inazumajapon.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Isaac Glass", equipo: "Inazuma Japón", posicion: "Defensa", elemento: "Bosque", foto: "isaac.webp", logoEquipo: "logo_inazumajapon.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
       // --- KNIGHTS OF QUEEN (IE3) ---
    { nombre: "Freddy McQueen", equipo: "Knights of Queen", posicion: "Portero", elemento: "Fuego", foto: "mcqueen.webp", logoEquipo: "logo_knightsofqueen.webp", logoPosicion: "PR.webp", logoElemento: "Fuego.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Jonny Gascoigne", equipo: "Knights of Queen", posicion: "Defensa", elemento: "Bosque", foto: "gascoigne.webp", logoEquipo: "logo_knightsofqueen.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "David Buckingham", equipo: "Knights of Queen", posicion: "Defensa", elemento: "Montaña", foto: "buckingham.webp", logoEquipo: "logo_knightsofqueen.webp", logoPosicion: "DF.webp", logoElemento: "Montaña.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Lance Ralton", equipo: "Knights of Queen", posicion: "Defensa", elemento: "Aire", foto: "ralton.webp", logoEquipo: "logo_knightsofqueen.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Edge Ripper", equipo: "Knights of Queen", posicion: "Defensa", elemento: "Bosque", foto: "ripper.webp", logoEquipo: "logo_knightsofqueen.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Peter Coole", equipo: "Knights of Queen", posicion: "Centrocampista", elemento: "Fuego", foto: "coole.webp", logoEquipo: "logo_knightsofqueen.webp", logoPosicion: "MD.webp", logoElemento: "Fuego.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Gary Mane", equipo: "Knights of Queen", posicion: "Centrocampista", elemento: "Montaña", foto: "mane.webp", logoEquipo: "logo_knightsofqueen.webp", logoPosicion: "MD.webp", logoElemento: "Montaña.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Paul Appleton", equipo: "Knights of Queen", posicion: "Centrocampista", elemento: "Bosque", foto: "appleton.webp", logoEquipo: "logo_knightsofqueen.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Eric Purpleton", equipo: "Knights of Queen", posicion: "Centrocampista", elemento: "Fuego", foto: "purpleton.webp", logoEquipo: "logo_knightsofqueen.webp", logoPosicion: "MD.webp", logoElemento: "Fuego.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Edgar Partinus", equipo: "Knights of Queen", posicion: "Delantero", elemento: "Bosque", foto: "partinus.webp", logoEquipo: "logo_knightsofqueen.webp", logoPosicion: "DL.webp", logoElemento: "Bosque.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Philip Arwen", equipo: "Knights of Queen", posicion: "Delantero", elemento: "Montaña", foto: "arwen.webp", logoEquipo: "logo_knightsofqueen.webp", logoPosicion: "DL.webp", logoElemento: "Montaña.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Servilius Jeeves", equipo: "Knights of Queen", posicion: "Portero", elemento: "Montaña", foto: "jeeves.webp", logoEquipo: "logo_knightsofqueen.webp", logoPosicion: "PR.webp", logoElemento: "Montaña.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Martin Squall", equipo: "Knights of Queen", posicion: "Defensa", elemento: "Fuego", foto: "squall.webp", logoEquipo: "logo_knightsofqueen.webp", logoPosicion: "DF.webp", logoElemento: "Fuego.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Nick Woodgate", equipo: "Knights of Queen", posicion: "Delantero", elemento: "Aire", foto: "woodgate.webp", logoEquipo: "logo_knightsofqueen.webp", logoPosicion: "DL.webp", logoElemento: "Aire.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Mikey Richards", equipo: "Knights of Queen", posicion: "Centrocampista", elemento: "Bosque", foto: "richards.webp", logoEquipo: "logo_knightsofqueen.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Sirius Pounding", equipo: "Knights of Queen", posicion: "Centrocampista", elemento: "Montaña", foto: "pounding.webp", logoEquipo: "logo_knightsofqueen.webp", logoPosicion: "MD.webp", logoElemento: "Montaña.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    // --- LEONES DEL DESIERTO (IE3) ---
    { nombre: "Nasir Mustafa", equipo: "Leones del Desierto", posicion: "Portero", elemento: "Fuego", foto: "mustafa.webp", logoEquipo: "logo_leonesdesierto.webp", logoPosicion: "PR.webp", logoElemento: "Fuego.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Faraz Farooq", equipo: "Leones del Desierto", posicion: "Defensa", elemento: "Bosque", foto: "farooq.webp", logoEquipo: "logo_leonesdesierto.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Bilal Kalil", equipo: "Leones del Desierto", posicion: "Defensa", elemento: "Bosque", foto: "kalil.webp", logoEquipo: "logo_leonesdesierto.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Jamila Wali", equipo: "Leones del Desierto", posicion: "Defensa", elemento: "Montaña", foto: "wali.webp", logoEquipo: "logo_leonesdesierto.webp", logoPosicion: "DF.webp", logoElemento: "Montaña.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Musa Sylla", equipo: "Leones del Desierto", posicion: "Defensa", elemento: "Bosque", foto: "sylla.webp", logoEquipo: "logo_leonesdesierto.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Yusuf Massoud", equipo: "Leones del Desierto", posicion: "Centrocampista", elemento: "Aire", foto: "massoud.webp", logoEquipo: "logo_leonesdesierto.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Sulayk Sulaiman", equipo: "Leones del Desierto", posicion: "Centrocampista", elemento: "Aire", foto: "sulaiman.webp", logoEquipo: "logo_leonesdesierto.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Sayid Armand", equipo: "Leones del Desierto", posicion: "Centrocampista", elemento: "Aire", foto: "armand.webp", logoEquipo: "logo_leonesdesierto.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Mansur Jasim", equipo: "Leones del Desierto", posicion: "Centrocampista", elemento: "Montaña", foto: "jasim.webp", logoEquipo: "logo_leonesdesierto.webp", logoPosicion: "MD.webp", logoElemento: "Montaña.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Zack Abdulla", equipo: "Leones del Desierto", posicion: "Delantero", elemento: "Fuego", foto: "abdulla.webp", logoEquipo: "logo_leonesdesierto.webp", logoPosicion: "DL.webp", logoElemento: "Fuego.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Majdi Ismail", equipo: "Leones del Desierto", posicion: "Delantero", elemento: "Bosque", foto: "majdi.webp", logoEquipo: "logo_leonesdesierto.webp", logoPosicion: "DL.webp", logoElemento: "Bosque.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Talal Hamad", equipo: "Leones del Desierto", posicion: "Portero", elemento: "Aire", foto: "hamad.webp", logoEquipo: "logo_leonesdesierto.webp", logoPosicion: "PR.webp", logoElemento: "Aire.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Hasan Ahmed", equipo: "Leones del Desierto", posicion: "Defensa", elemento: "Fuego", foto: "ahmed.webp", logoEquipo: "logo_leonesdesierto.webp", logoPosicion: "DF.webp", logoElemento: "Fuego.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Khalfan Jibril", equipo: "Leones del Desierto", posicion: "Defensa", elemento: "Bosque", foto: "jibril.webp", logoEquipo: "logo_leonesdesierto.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Rajab Ismail", equipo: "Leones del Desierto", posicion: "Centrocampista", elemento: "Aire", foto: "rajab.webp", logoEquipo: "logo_leonesdesierto.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Adel Siddique", equipo: "Leones del Desierto", posicion: "Delantero", elemento: "Montaña", foto: "siddique.webp", logoEquipo: "logo_leonesdesierto.webp", logoPosicion: "DL.webp", logoElemento: "Montaña.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    // --- LOS EMPERADORES (IE3) ---
    { nombre: "Nacho Ortega", equipo: "Los Emperadores", posicion: "Portero", elemento: "Fuego", foto: "ortega.webp", logoEquipo: "logo_losemperadores.webp", logoPosicion: "PR.webp", logoElemento: "Fuego.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Thiago Torres", equipo: "Los Emperadores", posicion: "Defensa", elemento: "Fuego", foto: "torres.webp", logoEquipo: "logo_losemperadores.webp", logoPosicion: "DF.webp", logoElemento: "Fuego.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Felipe Palacios", equipo: "Los Emperadores", posicion: "Defensa", elemento: "Bosque", foto: "palacios.webp", logoEquipo: "logo_losemperadores.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Miquel Ros", equipo: "Los Emperadores", posicion: "Defensa", elemento: "Bosque", foto: "ros.webp", logoEquipo: "logo_losemperadores.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Ramón Martínez", equipo: "Los Emperadores", posicion: "Defensa", elemento: "Montaña", foto: "martinez.webp", logoEquipo: "logo_losemperadores.webp", logoPosicion: "DF.webp", logoElemento: "Montaña.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Enrique Caroso", equipo: "Los Emperadores", posicion: "Centrocampista", elemento: "Aire", foto: "caroso.webp", logoEquipo: "logo_losemperadores.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Sergio López", equipo: "Los Emperadores", posicion: "Centrocampista", elemento: "Bosque", foto: "lopez.webp", logoEquipo: "logo_losemperadores.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Roberto Torinni", equipo: "Los Emperadores", posicion: "Centrocampista", elemento: "Aire", foto: "torinni.webp", logoEquipo: "logo_losemperadores.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Pablo Castiglione", equipo: "Los Emperadores", posicion: "Centrocampista", elemento: "Aire", foto: "castiglione.webp", logoEquipo: "logo_losemperadores.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Leone Balone", equipo: "Los Emperadores", posicion: "Delantero", elemento: "Fuego", foto: "balone.webp", logoEquipo: "logo_losemperadores.webp", logoPosicion: "DL.webp", logoElemento: "Fuego.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Diego Oro", equipo: "Los Emperadores", posicion: "Delantero", elemento: "Montaña", foto: "oro.webp", logoEquipo: "logo_losemperadores.webp", logoPosicion: "DL.webp", logoElemento: "Montaña.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Lionel Cruz", equipo: "Los Emperadores", posicion: "Portero", elemento: "Aire", foto: "cruz.webp", logoEquipo: "logo_losemperadores.webp", logoPosicion: "PR.webp", logoElemento: "Aire.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Mario Saviola", equipo: "Los Emperadores", posicion: "Delantero", elemento: "Fuego", foto: "saviola.webp", logoEquipo: "logo_losemperadores.webp", logoPosicion: "DL.webp", logoElemento: "Fuego.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Hernán Tévez", equipo: "Los Emperadores", posicion: "Defensa", elemento: "Aire", foto: "tevez.webp", logoEquipo: "logo_losemperadores.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Herman Samuel", equipo: "Los Emperadores", posicion: "Centrocampista", elemento: "Bosque", foto: "samuel.webp", logoEquipo: "logo_losemperadores.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Ricardo Agüero", equipo: "Los Emperadores", posicion: "Delantero", elemento: "Montaña", foto: "aguero.webp", logoEquipo: "logo_losemperadores.webp", logoPosicion: "DL.webp", logoElemento: "Montaña.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
       // --- LOS ROJOS (IE3) ---
    { nombre: "Alfonso Íñigo", equipo: "Los Rojos", posicion: "Portero", elemento: "Fuego", foto: "inigo.webp", logoEquipo: "logo_losrojos.webp", logoPosicion: "PR.webp", logoElemento: "Fuego.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "José Costa", equipo: "Los Rojos", posicion: "Defensa", elemento: "Aire", foto: "costa.webp", logoEquipo: "logo_losrojos.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
     { nombre: "José López", equipo: "Los Rojos", posicion: "Defensa", elemento: "Bosque", foto: "joselopez.webp", logoEquipo: "logo_losrojos.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Antonio Garrido", equipo: "Los Rojos", posicion: "Defensa", elemento: "Montaña", foto: "garrido.webp", logoEquipo: "logo_losrojos.webp", logoPosicion: "DF.webp", logoElemento: "Montaña.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Víctor García", equipo: "Los Rojos", posicion: "Defensa", elemento: "Montaña", foto: "garcia.webp", logoEquipo: "logo_losrojos.webp", logoPosicion: "DF.webp", logoElemento: "Montaña.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Joan Rodríguez", equipo: "Los Rojos", posicion: "Centrocampista", elemento: "Bosque", foto: "rodriguez.webp", logoEquipo: "logo_losrojos.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Igor Ferreira", equipo: "Los Rojos", posicion: "Centrocampista", elemento: "Fuego", foto: "ferreira.webp", logoEquipo: "logo_losrojos.webp", logoPosicion: "MD.webp", logoElemento: "Fuego.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Miguel Pereira", equipo: "Los Rojos", posicion: "Centrocampista", elemento: "Aire", foto: "pereira.webp", logoEquipo: "logo_losrojos.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Borja Costa", equipo: "Los Rojos", posicion: "Centrocampista", elemento: "Aire", foto: "borja.webp", logoEquipo: "logo_losrojos.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Mateo Bonachea", equipo: "Los Rojos", posicion: "Delantero", elemento: "Montaña", foto: "bonachea.webp", logoEquipo: "logo_losrojos.webp", logoPosicion: "DL.webp", logoElemento: "Montaña.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Miguel Jiménez", equipo: "Los Rojos", posicion: "Delantero", elemento: "Bosque", foto: "jimenez.webp", logoEquipo: "logo_losrojos.webp", logoPosicion: "DL.webp", logoElemento: "Bosque.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Juan Espindola", equipo: "Los Rojos", posicion: "Portero", elemento: "Montaña", foto: "espindola.webp", logoEquipo: "logo_losrojos.webp", logoPosicion: "PR.webp", logoElemento: "Montaña.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Isaac César", equipo: "Los Rojos", posicion: "Delantero", elemento: "Aire", foto: "cesar.webp", logoEquipo: "logo_losrojos.webp", logoPosicion: "DL.webp", logoElemento: "Aire.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Laudelino Castor", equipo: "Los Rojos", posicion: "Defensa", elemento: "Bosque", foto: "castor.webp", logoEquipo: "logo_losrojos.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Carlos Arroyo", equipo: "Los Rojos", posicion: "Centrocampista", elemento: "Montaña", foto: "arroyo.webp", logoEquipo: "logo_losrojos.webp", logoPosicion: "MD.webp", logoElemento: "Montaña.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Federico Rubiera", equipo: "Los Rojos", posicion: "Delantero", elemento: "Fuego", foto: "rubiera.webp", logoEquipo: "logo_losrojos.webp", logoPosicion: "DL.webp", logoElemento: "Fuego.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    // --- ORFEO (IE3) ---
    { nombre: "Gigi Blasi", equipo: "Orfeo", posicion: "Portero", elemento: "Aire", foto: "blasi.webp", logoEquipo: "logo_orfeo.webp", logoPosicion: "PR.webp", logoElemento: "Aire.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Vento Galliano", equipo: "Orfeo", posicion: "Defensa", elemento: "Aire", foto: "galliano.webp", logoEquipo: "logo_orfeo.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Otto Nobili", equipo: "Orfeo", posicion: "Defensa", elemento: "Bosque", foto: "nobili.webp", logoEquipo: "logo_orfeo.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Anton Graziuso", equipo: "Orfeo", posicion: "Defensa", elemento: "Fuego", foto: "graziuso.webp", logoEquipo: "logo_orfeo.webp", logoPosicion: "DF.webp", logoElemento: "Fuego.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Marco Maserati", equipo: "Orfeo", posicion: "Defensa", elemento: "Montaña", foto: "maserati.webp", logoEquipo: "logo_orfeo.webp", logoPosicion: "DF.webp", logoElemento: "Montaña.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Angelo Gabrini", equipo: "Orfeo", posicion: "Centrocampista", elemento: "Aire", foto: "gabrini.webp", logoEquipo: "logo_orfeo.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Giacomo Yani", equipo: "Orfeo", posicion: "Centrocampista", elemento: "Montaña", foto: "yani.webp", logoEquipo: "logo_orfeo.webp", logoPosicion: "MD.webp", logoElemento: "Montaña.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Dante Diavolo", equipo: "Orfeo", posicion: "Centrocampista", elemento: "Fuego", foto: "diavolo.webp", logoEquipo: "logo_orfeo.webp", logoPosicion: "MD.webp", logoElemento: "Fuego.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Paolo Bianchi", equipo: "Orfeo", posicion: "Delantero", elemento: "Bosque", foto: "bianchi.webp", logoEquipo: "logo_orfeo.webp", logoPosicion: "DL.webp", logoElemento: "Bosque.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Raffaele Generani", equipo: "Orfeo", posicion: "Delantero", elemento: "Montaña", foto: "generani.webp", logoEquipo: "logo_orfeo.webp", logoPosicion: "DL.webp", logoElemento: "Montaña.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Daniele Santini", equipo: "Orfeo", posicion: "Portero", elemento: "Fuego", foto: "santini.webp", logoEquipo: "logo_orfeo.webp", logoPosicion: "PR.webp", logoElemento: "Fuego.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Enrico Oconti", equipo: "Orfeo", posicion: "Defensa", elemento: "Montaña", foto: "oconti.webp", logoEquipo: "logo_orfeo.webp", logoPosicion: "DF.webp", logoElemento: "Montaña.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Alessandro Rossa", equipo: "Orfeo", posicion: "Centrocampista", elemento: "Bosque", foto: "rossa.webp", logoEquipo: "logo_orfeo.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Giuseppe Carnivale", equipo: "Orfeo", posicion: "Defensa", elemento: "Aire", foto: "carnivale.webp", logoEquipo: "logo_orfeo.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Gianluca Zanardi", equipo: "Orfeo", posicion: "Centrocampista", elemento: "Bosque", foto: "zanardi.webp", logoEquipo: "logo_orfeo.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    // --- OS REIS (IE3) ---
    { nombre: "Falcão Da Silva", equipo: "Os Reis", posicion: "Portero", elemento: "Montaña", foto: "dasilva.webp", logoEquipo: "logo_osreis.webp", logoPosicion: "PR.webp", logoElemento: "Montaña.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Carlos Lagarto", equipo: "Os Reis", posicion: "Defensa", elemento: "Bosque", foto: "lagarto.webp", logoEquipo: "logo_osreis.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Antonio Bagre", equipo: "Os Reis", posicion: "Defensa", elemento: "Aire", foto: "bagre.webp", logoEquipo: "logo_osreis.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Monstro Ximenes", equipo: "Os Reis", posicion: "Defensa", elemento: "Fuego", foto: "monstro.webp", logoEquipo: "logo_osreis.webp", logoPosicion: "DF.webp", logoElemento: "Fuego.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Formiga Clemens", equipo: "Os Reis", posicion: "Defensa", elemento: "Montaña", foto: "clemens.webp", logoEquipo: "logo_osreis.webp", logoPosicion: "DF.webp", logoElemento: "Montaña.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Presa Passos", equipo: "Os Reis", posicion: "Centrocampista", elemento: "Aire", foto: "passos.webp", logoEquipo: "logo_osreis.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Bolboreta Barboza", equipo: "Os Reis", posicion: "Centrocampista", elemento: "Aire", foto: "barboza.webp", logoEquipo: "logo_osreis.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Coruja Cerezo", equipo: "Os Reis", posicion: "Centrocampista", elemento: "Montaña", foto: "cerezo.webp", logoEquipo: "logo_osreis.webp", logoPosicion: "MD.webp", logoElemento: "Montaña.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Leonardo Almeida", equipo: "Os Reis", posicion: "Centrocampista", elemento: "Bosque", foto: "almeida.webp", logoEquipo: "logo_osreis.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Mac Robingo", equipo: "Os Reis", posicion: "Delantero", elemento: "Fuego", foto: "robingo.webp", logoEquipo: "logo_osreis.webp", logoPosicion: "DL.webp", logoElemento: "Fuego.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Gato Carvalho", equipo: "Os Reis", posicion: "Delantero", elemento: "Fuego", foto: "gato.webp", logoEquipo: "logo_osreis.webp", logoPosicion: "DL.webp", logoElemento: "Fuego.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Xavier Ribeiro", equipo: "Os Reis", posicion: "Portero", elemento: "Montaña", foto: "ribeiro.webp", logoEquipo: "logo_osreis.webp", logoPosicion: "PR.webp", logoElemento: "Montaña.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Ulisses Nogueira", equipo: "Os Reis", posicion: "Defensa", elemento: "Fuego", foto: "nogueira.webp", logoEquipo: "logo_osreis.webp", logoPosicion: "DF.webp", logoElemento: "Fuego.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Gervasio Oliveira", equipo: "Os Reis", posicion: "Defensa", elemento: "Fuego", foto: "oliveira.webp", logoEquipo: "logo_osreis.webp", logoPosicion: "DF.webp", logoElemento: "Fuego.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Tigre Mendes", equipo: "Os Reis", posicion: "Centrocampista", elemento: "Aire", foto: "mendes.webp", logoEquipo: "logo_osreis.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Grillo Santos", equipo: "Os Reis", posicion: "Delantero", elemento: "Bosque", foto: "santos.webp", logoEquipo: "logo_osreis.webp", logoPosicion: "DL.webp", logoElemento: "Bosque.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    // --- SKY TEAM (IE3) ---
    { nombre: "Anorel", equipo: "Sky Team", posicion: "Portero", elemento: "Bosque", foto: "anorel.webp", logoEquipo: "logo_skyteam.webp", logoPosicion: "PR.webp", logoElemento: "Bosque.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Nenel", equipo: "Sky Team", posicion: "Defensa", elemento: "Fuego", foto: "nenel.webp", logoEquipo: "logo_skyteam.webp", logoPosicion: "DF.webp", logoElemento: "Fuego.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Genel", equipo: "Sky Team", posicion: "Defensa", elemento: "Montaña", foto: "genel.webp", logoEquipo: "logo_skyteam.webp", logoPosicion: "DF.webp", logoElemento: "Montaña.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Ekadel", equipo: "Sky Team", posicion: "Defensa", elemento: "Aire", foto: "ekadel.webp", logoEquipo: "logo_skyteam.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Lephiel", equipo: "Sky Team", posicion: "Defensa", elemento: "Montaña", foto: "lephiel.webp", logoEquipo: "logo_skyteam.webp", logoPosicion: "DF.webp", logoElemento: "Montaña.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Sachinel", equipo: "Sky Team", posicion: "Centrocampista", elemento: "Montaña", foto: "sachinel.webp", logoEquipo: "logo_skyteam.webp", logoPosicion: "MD.webp", logoElemento: "Montaña.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Wenel", equipo: "Sky Team", posicion: "Centrocampista", elemento: "Fuego", foto: "wenel.webp", logoEquipo: "logo_skyteam.webp", logoPosicion: "MD.webp", logoElemento: "Fuego.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Nuel", equipo: "Sky Team", posicion: "Centrocampista", elemento: "Bosque", foto: "nuel.webp", logoEquipo: "logo_skyteam.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Ientel", equipo: "Sky Team", posicion: "Centrocampista", elemento: "Bosque", foto: "ientel.webp", logoEquipo: "logo_skyteam.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Gaiel", equipo: "Sky Team", posicion: "Delantero", elemento: "Aire", foto: "gaiel.webp", logoEquipo: "logo_skyteam.webp", logoPosicion: "DL.webp", logoElemento: "Aire.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Sael", equipo: "Sky Team", posicion: "Delantero", elemento: "Bosque", foto: "sael.webp", logoEquipo: "logo_skyteam.webp", logoPosicion: "DL.webp", logoElemento: "Bosque.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    // --- THE LITTLE GIANTS (IE3) ---
    { nombre: "Hector Helio", equipo: "The Little Giants", posicion: "Portero", elemento: "Montaña", foto: "helio.webp", logoEquipo: "logo_littlegiants.webp", logoPosicion: "PR.webp", logoElemento: "Montaña.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Zephyr Vitesse", equipo: "The Little Giants", posicion: "Defensa", elemento: "Aire", foto: "vitesse.webp", logoEquipo: "logo_littlegiants.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Walter Mountain", equipo: "The Little Giants", posicion: "Defensa", elemento: "Montaña", foto: "mountain.webp", logoEquipo: "logo_littlegiants.webp", logoPosicion: "DF.webp", logoElemento: "Montaña.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Jimi Gaines", equipo: "The Little Giants", posicion: "Defensa", elemento: "Bosque", foto: "gaines.webp", logoEquipo: "logo_littlegiants.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Ian Ferrum", equipo: "The Little Giants", posicion: "Defensa", elemento: "Fuego", foto: "ferrum.webp", logoEquipo: "logo_littlegiants.webp", logoPosicion: "DF.webp", logoElemento: "Fuego.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Quint Hampton", equipo: "The Little Giants", posicion: "Centrocampista", elemento: "Aire", foto: "hampton.webp", logoEquipo: "logo_littlegiants.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Yasir Haddad", equipo: "The Little Giants", posicion: "Centrocampista", elemento: "Bosque", foto: "haddad.webp", logoEquipo: "logo_littlegiants.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Keith Ryan", equipo: "The Little Giants", posicion: "Centrocampista", elemento: "Fuego", foto: "ryan.webp", logoEquipo: "logo_littlegiants.webp", logoPosicion: "MD.webp", logoElemento: "Fuego.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Maximino Cruz", equipo: "The Little Giants", posicion: "Centrocampista", elemento: "Aire", foto: "maxi.webp", logoEquipo: "logo_littlegiants.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Gareth Flare", equipo: "The Little Giants", posicion: "Delantero", elemento: "Fuego", foto: "flare.webp", logoEquipo: "logo_littlegiants.webp", logoPosicion: "DL.webp", logoElemento: "Fuego.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Drago Hill", equipo: "The Little Giants", posicion: "Delantero", elemento: "Bosque", foto: "drago.webp", logoEquipo: "logo_littlegiants.webp", logoPosicion: "DL.webp", logoElemento: "Bosque.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Keenan DiFortune", equipo: "The Little Giants", posicion: "Portero", elemento: "Bosque", foto: "difortune.webp", logoEquipo: "logo_littlegiants.webp", logoPosicion: "PR.webp", logoElemento: "Bosque.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Jarell Mangrove", equipo: "The Little Giants", posicion: "Defensa", elemento: "Fuego", foto: "mangrove.webp", logoEquipo: "logo_littlegiants.webp", logoPosicion: "DF.webp", logoElemento: "Fuego.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Vic Vitrum", equipo: "The Little Giants", posicion: "Centrocampista", elemento: "Montaña", foto: "vitrum.webp", logoEquipo: "logo_littlegiants.webp", logoPosicion: "MD.webp", logoElemento: "Montaña.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Li Leung", equipo: "The Little Giants", posicion: "Centrocampista", elemento: "Aire", foto: "leung.webp", logoEquipo: "logo_littlegiants.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Jazzy Hedgeer", equipo: "The Little Giants", posicion: "Delantero", elemento: "Bosque", foto: "hedgeer.webp", logoEquipo: "logo_littlegiants.webp", logoPosicion: "DL.webp", logoElemento: "Bosque.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
       // --- UNICORN (IE3) ---
    { nombre: "Billy Dash", equipo: "Unicorn", posicion: "Portero", elemento: "Bosque", foto: "dash.webp", logoEquipo: "logo_unicorn.webp", logoPosicion: "PR.webp", logoElemento: "Bosque.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Ted Bryant", equipo: "Unicorn", posicion: "Defensa", elemento: "Montaña", foto: "bryant.webp", logoEquipo: "logo_unicorn.webp", logoPosicion: "DF.webp", logoElemento: "Montaña.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Tony Strider", equipo: "Unicorn", posicion: "Defensa", elemento: "Montaña", foto: "strider.webp", logoEquipo: "logo_unicorn.webp", logoPosicion: "DF.webp", logoElemento: "Montaña.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Drake Dynamo", equipo: "Unicorn", posicion: "Defensa", elemento: "Aire", foto: "dynamo.webp", logoEquipo: "logo_unicorn.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Steve Woodmark", equipo: "Unicorn", posicion: "Centrocampista", elemento: "Fuego", foto: "woodmark.webp", logoEquipo: "logo_unicorn.webp", logoPosicion: "MD.webp", logoElemento: "Fuego.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Shane Pierce", equipo: "Unicorn", posicion: "Centrocampista", elemento: "Montaña", foto: "pierce.webp", logoEquipo: "logo_unicorn.webp", logoPosicion: "MD.webp", logoElemento: "Montaña.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Mark Krueger", equipo: "Unicorn", posicion: "Centrocampista", elemento: "Bosque", foto: "krueger.webp", logoEquipo: "logo_unicorn.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Dylan Keats", equipo: "Unicorn", posicion: "Delantero", elemento: "Fuego", foto: "keats.webp", logoEquipo: "logo_unicorn.webp", logoPosicion: "DL.webp", logoElemento: "Fuego.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Gabriel Jax", equipo: "Unicorn", posicion: "Delantero", elemento: "Montaña", foto: "jax.webp", logoEquipo: "logo_unicorn.webp", logoPosicion: "DL.webp", logoElemento: "Montaña.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Alex Hawke", equipo: "Unicorn", posicion: "Portero", elemento: "Montaña", foto: "hawke.webp", logoEquipo: "logo_unicorn.webp", logoPosicion: "PR.webp", logoElemento: "Montaña.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Corey Washington", equipo: "Unicorn", posicion: "Defensa", elemento: "Aire", foto: "washington.webp", logoEquipo: "logo_unicorn.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Bob Bobbins", equipo: "Unicorn", posicion: "Defensa", elemento: "Aire", foto: "bobbins.webp", logoEquipo: "logo_unicorn.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Petie Pooma", equipo: "Unicorn", posicion: "Centrocampista", elemento: "Bosque", foto: "pooma.webp", logoEquipo: "logo_unicorn.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Norbert Poindexter", equipo: "Unicorn", posicion: "Delantero", elemento: "Fuego", foto: "poindexter.webp", logoEquipo: "logo_unicorn.webp", logoPosicion: "DL.webp", logoElemento: "Fuego.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    // --- EQUIPO DE GARSHIELD (IE3) ---
    { nombre: "Cyril Fox", equipo: "Equipo de Garshield", posicion: "Portero", elemento: "Montaña", foto: "fox.webp", logoEquipo: "logo_garshield.webp", logoPosicion: "PR.webp", logoElemento: "Montaña.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Jacques Allemand", equipo: "Equipo de Garshield", posicion: "Defensa", elemento: "Bosque", foto: "allemand.webp", logoEquipo: "logo_garshield.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Phil A. Minion", equipo: "Equipo de Garshield", posicion: "Defensa", elemento: "Montaña", foto: "minion.webp", logoEquipo: "logo_garshield.webp", logoPosicion: "DF.webp", logoElemento: "Montaña.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Buddy Plains", equipo: "Equipo de Garshield", posicion: "Defensa", elemento: "Bosque", foto: "plains.webp", logoEquipo: "logo_garshield.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Dean Goddard", equipo: "Equipo de Garshield", posicion: "Defensa", elemento: "Montaña", foto: "goddard.webp", logoEquipo: "logo_garshield.webp", logoPosicion: "DF.webp", logoElemento: "Montaña.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Cecil Crowley", equipo: "Equipo de Garshield", posicion: "Centrocampista", elemento: "Aire", foto: "crowley.webp", logoEquipo: "logo_garshield.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Seth Hedges", equipo: "Equipo de Garshield", posicion: "Centrocampista", elemento: "Montaña", foto: "hedges.webp", logoEquipo: "logo_garshield.webp", logoPosicion: "MD.webp", logoElemento: "Montaña.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Niccolò Mantegna", equipo: "Equipo de Garshield", posicion: "Centrocampista", elemento: "Bosque", foto: "mantegna.webp", logoEquipo: "logo_garshield.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Damien Crawford", equipo: "Equipo de Garshield", posicion: "Centrocampista", elemento: "Aire", foto: "crawford.webp", logoEquipo: "logo_garshield.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Avinash Chowdhury", equipo: "Equipo de Garshield", posicion: "Delantero", elemento: "Aire", foto: "chowdhury.webp", logoEquipo: "logo_garshield.webp", logoPosicion: "DL.webp", logoElemento: "Aire.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Sedgley Scofield", equipo: "Equipo de Garshield", posicion: "Delantero", elemento: "Bosque", foto: "scofield.webp", logoEquipo: "logo_garshield.webp", logoPosicion: "DL.webp", logoElemento: "Bosque.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Grizzler Bruin", equipo: "Equipo de Garshield", posicion: "Portero", elemento: "Fuego", foto: "bruin.webp", logoEquipo: "logo_garshield.webp", logoPosicion: "PR.webp", logoElemento: "Fuego.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Ian C. Wincy", equipo: "Equipo de Garshield", posicion: "Defensa", elemento: "Bosque", foto: "wincy.webp", logoEquipo: "logo_garshield.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Bandy Horsman", equipo: "Equipo de Garshield", posicion: "Centrocampista", elemento: "Montaña", foto: "horsman.webp", logoEquipo: "logo_garshield.webp", logoPosicion: "MD.webp", logoElemento: "Montaña.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Ali Caiman", equipo: "Equipo de Garshield", posicion: "Delantero", elemento: "Aire", foto: "caiman.webp", logoEquipo: "logo_garshield.webp", logoPosicion: "DL.webp", logoElemento: "Aire.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
    { nombre: "Chris Ellis", equipo: "Equipo de Garshield", posicion: "Defensa", elemento: "Aire", foto: "ellis.webp", logoEquipo: "logo_garshield.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp", saga: "IE3", logoSaga: "saga_ie3.svg" },
{ nombre: "Ishmael Ahab", equipo: "Cala Pirata", saga: "GO", posicion: "Portero", elemento: "Aire", foto: "ishmael.webp", logoEquipo: "logo_cala_pirata.webp", logoSaga: "logo_go.webp", logoPosicion: "GK.webp", logoElemento: "Aire.webp" },
{ nombre: "Octavus Kraken", equipo: "Cala Pirata", saga: "GO", posicion: "Defensa", elemento: "Fuego", foto: "octavus.webp", logoEquipo: "logo_cala_pirata.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Fuego.webp" },
{ nombre: "Roger Jolly", equipo: "Cala Pirata", saga: "GO", posicion: "Defensa", elemento: "Montaña", foto: "roger.webp", logoEquipo: "logo_cala_pirata.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Montana.webp" },
{ nombre: "Sinbad Saylor", equipo: "Cala Pirata", saga: "GO", posicion: "Defensa", elemento: "Fuego", foto: "sinbad.webp", logoEquipo: "logo_cala_pirata.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Fuego.webp" },
{ nombre: "Rob Crusoe", equipo: "Cala Pirata", saga: "GO", posicion: "Defensa", elemento: "Aire", foto: "crusoe.webp", logoEquipo: "logo_cala_pirata.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp" },
{ nombre: "Cheung Po", equipo: "Cala Pirata", saga: "GO", posicion: "Centrocampista", elemento: "Bosque", foto: "cheung.webp", logoEquipo: "logo_cala_pirata.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp" },
{ nombre: "William Kidd", equipo: "Cala Pirata", saga: "GO", posicion: "Centrocampista", elemento: "Bosque", foto: "kidd.webp", logoEquipo: "logo_cala_pirata.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp" },
{ nombre: "Santelmo Phyre", equipo: "Cala Pirata", saga: "GO", posicion: "Centrocampista", elemento: "Fuego", foto: "santelmo.webp", logoEquipo: "logo_cala_pirata.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Fuego.webp" },
{ nombre: "Dakkar Nemo", equipo: "Cala Pirata", saga: "GO", posicion: "Centrocampista", elemento: "Aire", foto: "dakkar.webp", logoEquipo: "logo_cala_pirata.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp" },
{ nombre: "Davy Jones", equipo: "Cala Pirata", saga: "GO", posicion: "Delantero", elemento: "Aire", foto: "davy.webp", logoEquipo: "logo_cala_pirata.webp", logoSaga: "logo_go.webp", logoPosicion: "FW.webp", logoElemento: "Aire.webp" },
{ nombre: "Calico Corsair", equipo: "Cala Pirata", saga: "GO", posicion: "Delantero", elemento: "Bosque", foto: "calico.webp", logoEquipo: "logo_cala_pirata.webp", logoSaga: "logo_go.webp", logoPosicion: "FW.webp", logoElemento: "Bosque.webp" },
{ nombre: "Nick Tofobia", equipo: "Cala Pirata", saga: "GO", posicion: "Portero", elemento: "Fuego", foto: "tofobia.webp", logoEquipo: "logo_cala_pirata.webp", logoSaga: "logo_go.webp", logoPosicion: "GK.webp", logoElemento: "Fuego.webp" },
{ nombre: "Marley Hookson", equipo: "Cala Pirata", saga: "GO", posicion: "Centrocampista", elemento: "Fuego", foto: "marley.webp", logoEquipo: "logo_cala_pirata.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Fuego.webp" },
{ nombre: "Bart Black", equipo: "Cala Pirata", saga: "GO", posicion: "Defensa", elemento: "Aire", foto: "bart.webp", logoEquipo: "logo_cala_pirata.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp" },
{ nombre: "Frank Drake", equipo: "Cala Pirata", saga: "GO", posicion: "Defensa", elemento: "Montaña", foto: "drake.webp", logoEquipo: "logo_cala_pirata.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Montana.webp" },
{ nombre: "Barnabas Rossa", equipo: "Cala Pirata", saga: "GO", posicion: "Delantero", elemento: "Bosque", foto: "barnabas.webp", logoEquipo: "logo_cala_pirata.webp", logoSaga: "logo_go.webp", logoPosicion: "FW.webp", logoElemento: "Bosque.webp" },
{ nombre: "Alessandro il Grande", equipo: "Academia Militar Mar de Luna", saga: "GO", posicion: "Portero", elemento: "Montaña", foto: "alessandro.webp", logoEquipo: "logo_mar_de_luna.webp", logoSaga: "logo_go.webp", logoPosicion: "GK.webp", logoElemento: "Montana.webp" },
{ nombre: "Gene Ghiskhan", equipo: "Academia Militar Mar de Luna", saga: "GO", posicion: "Defensa", elemento: "Montaña", foto: "gene.webp", logoEquipo: "logo_mar_de_luna.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Montana.webp" },
{ nombre: "Attila Hun", equipo: "Academia Militar Mar de Luna", saga: "GO", posicion: "Defensa", elemento: "Fuego", foto: "attila.webp", logoEquipo: "logo_mar_de_luna.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Fuego.webp" },
{ nombre: "Sun Tzu", equipo: "Academia Militar Mar de Luna", saga: "GO", posicion: "Defensa", elemento: "Aire", foto: "sun.webp", logoEquipo: "logo_mar_de_luna.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp" },
{ nombre: "Arty Xerxes", equipo: "Academia Militar Mar de Luna", saga: "GO", posicion: "Defensa", elemento: "Bosque", foto: "arty.webp", logoEquipo: "logo_mar_de_luna.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp" },
{ nombre: "Darius Cyrus", equipo: "Academia Militar Mar de Luna", saga: "GO", posicion: "Centrocampista", elemento: "Aire", foto: "darius.webp", logoEquipo: "logo_mar_de_luna.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp" },
{ nombre: "Jerry Onimo", equipo: "Academia Militar Mar de Luna", saga: "GO", posicion: "Centrocampista", elemento: "Fuego", foto: "jerry.webp", logoEquipo: "logo_mar_de_luna.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Fuego.webp" },
{ nombre: "Leon Ohnepart", equipo: "Academia Militar Mar de Luna", saga: "GO", posicion: "Centrocampista", elemento: "Montaña", foto: "ohnepart.webp", logoEquipo: "logo_mar_de_luna.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Montana.webp" },
{ nombre: "Robert Lee", equipo: "Academia Militar Mar de Luna", saga: "GO", posicion: "Delantero", elemento: "Montaña", foto: "robert.webp", logoEquipo: "logo_mar_de_luna.webp", logoSaga: "logo_go.webp", logoPosicion: "FW.webp", logoElemento: "Montana.webp" },
{ nombre: "Nobby Naga", equipo: "Academia Militar Mar de Luna", saga: "GO", posicion: "Delantero", elemento: "Aire", foto: "nobby.webp", logoEquipo: "logo_mar_de_luna.webp", logoSaga: "logo_go.webp", logoPosicion: "FW.webp", logoElemento: "Aire.webp" },
{ nombre: "Salvador Addin", equipo: "Academia Militar Mar de Luna", saga: "GO", posicion: "Portero", elemento: "Aire", foto: "addin.webp", logoEquipo: "logo_mar_de_luna.webp", logoSaga: "logo_go.webp", logoPosicion: "GK.webp", logoElemento: "Aire.webp" },
{ nombre: "Otto Bismark", equipo: "Academia Militar Mar de Luna", saga: "GO", posicion: "Defensa", elemento: "Bosque", foto: "bismark.webp", logoEquipo: "logo_mar_de_luna.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp" },
{ nombre: "Jean Darc", equipo: "Academia Militar Mar de Luna", saga: "GO", posicion: "Defensa", elemento: "Bosque", foto: "jean.webp", logoEquipo: "logo_mar_de_luna.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp" },
{ nombre: "Bobby Bruce", equipo: "Academia Militar Mar de Luna", saga: "GO", posicion: "Delantero", elemento: "Montaña", foto: "bruce.webp", logoEquipo: "logo_mar_de_luna.webp", logoSaga: "logo_go.webp", logoPosicion: "FW.webp", logoElemento: "Montana.webp" },
{ nombre: "Hanny Bawl", equipo: "Academia Militar Mar de Luna", saga: "GO", posicion: "Delantero", elemento: "Aire", foto: "hanny.webp", logoEquipo: "logo_mar_de_luna.webp", logoSaga: "logo_go.webp", logoPosicion: "FW.webp", logoElemento: "Aire.webp" },
{ nombre: "Starbuck Rogers", equipo: "Colegio Concertado Vía Láctea", saga: "GO", posicion: "Portero", elemento: "Montaña", foto: "starbuck.webp", logoEquipo: "logo_via_lactea.webp", logoSaga: "logo_go.webp", logoPosicion: "GK.webp", logoElemento: "Montana.webp" },
{ nombre: "Worff Chewback", equipo: "Colegio Concertado Vía Láctea", saga: "GO", posicion: "Defensa", elemento: "Montaña", foto: "worff.webp", logoEquipo: "logo_via_lactea.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Montana.webp" },
{ nombre: "Dart H. Cylon", equipo: "Colegio Concertado Vía Láctea", saga: "GO", posicion: "Defensa", elemento: "Bosque", foto: "dart.webp", logoEquipo: "logo_via_lactea.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp" },
{ nombre: "Scotty O'Brien", equipo: "Colegio Concertado Vía Láctea", saga: "GO", posicion: "Defensa", elemento: "Montaña", foto: "obrien.webp", logoEquipo: "logo_via_lactea.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Montana.webp" },
{ nombre: "Billy-Lee Adarma", equipo: "Colegio Concertado Vía Láctea", saga: "GO", posicion: "Centrocampista", elemento: "Fuego", foto: "billy_lee.webp", logoEquipo: "logo_via_lactea.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Fuego.webp" },
{ nombre: "Zaphod Riker", equipo: "Colegio Concertado Vía Láctea", saga: "GO", posicion: "Centrocampista", elemento: "Aire", foto: "zaphod.webp", logoEquipo: "logo_via_lactea.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp" },
{ nombre: "Cyber Dalekman", equipo: "Colegio Concertado Vía Láctea", saga: "GO", posicion: "Centrocampista", elemento: "Montaña", foto: "cyber.webp", logoEquipo: "logo_via_lactea.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Montana.webp" },
{ nombre: "Lucas Skywalk", equipo: "Colegio Concertado Vía Láctea", saga: "GO", posicion: "Centrocampista", elemento: "Aire", foto: "lucas.webp", logoEquipo: "logo_via_lactea.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp" },
{ nombre: "Jimmy Kyrk", equipo: "Colegio Concertado Vía Láctea", saga: "GO", posicion: "Delantero", elemento: "Bosque", foto: "jimmy.webp", logoEquipo: "logo_via_lactea.webp", logoSaga: "logo_go.webp", logoPosicion: "FW.webp", logoElemento: "Bosque.webp" },
{ nombre: "Harkness Torchwood", equipo: "Colegio Concertado Vía Láctea", saga: "GO", posicion: "Delantero", elemento: "Montaña", foto: "harkness.webp", logoEquipo: "logo_via_lactea.webp", logoSaga: "logo_go.webp", logoPosicion: "FW.webp", logoElemento: "Montana.webp" },
{ nombre: "Jean-Luc Janeway", equipo: "Colegio Concertado Vía Láctea", saga: "GO", posicion: "Delantero", elemento: "Fuego", foto: "jean_luc.webp", logoEquipo: "logo_via_lactea.webp", logoSaga: "logo_go.webp", logoPosicion: "FW.webp", logoElemento: "Fuego.webp" },
{ nombre: "Wesley Sheridan", equipo: "Colegio Concertado Vía Láctea", saga: "GO", posicion: "Portero", elemento: "Aire", foto: "wesley.webp", logoEquipo: "logo_via_lactea.webp", logoSaga: "logo_go.webp", logoPosicion: "GK.webp", logoElemento: "Aire.webp" },
{ nombre: "Sithri Peon", equipo: "Colegio Concertado Vía Láctea", saga: "GO", posicion: "Defensa", elemento: "Montaña", foto: "sithri.webp", logoEquipo: "logo_via_lactea.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Montana.webp" },
{ nombre: "Isaac Binks", equipo: "Colegio Concertado Vía Láctea", saga: "GO", posicion: "Defensa", elemento: "Bosque", foto: "binks.webp", logoEquipo: "logo_via_lactea.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp" },
{ nombre: "Carl Rissian", equipo: "Colegio Concertado Vía Láctea", saga: "GO", posicion: "Centrocampista", elemento: "Montaña", foto: "rissian.webp", logoEquipo: "logo_via_lactea.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Montana.webp" },
{ nombre: "Robert Affett", equipo: "Colegio Concertado Vía Láctea", saga: "GO", posicion: "Delantero", elemento: "Fuego", foto: "affett.webp", logoEquipo: "logo_via_lactea.webp", logoSaga: "logo_go.webp", logoPosicion: "FW.webp", logoElemento: "Fuego.webp" },
{ nombre: "Par Scal", equipo: "Colegio de Empollones", saga: "GO", posicion: "Portero", elemento: "Fuego", foto: "par.webp", logoEquipo: "logo_colegio_empollones.webp", logoSaga: "logo_go.webp", logoPosicion: "GK.webp", logoElemento: "Fuego.webp" },
{ nombre: "Tez La", equipo: "Colegio de Empollones", saga: "GO", posicion: "Defensa", elemento: "Bosque", foto: "la.webp", logoEquipo: "logo_colegio_empollones.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp" },
{ nombre: "Aris Tottle", equipo: "Colegio de Empollones", saga: "GO", posicion: "Defensa", elemento: "Montaña", foto: "aris.webp", logoEquipo: "logo_colegio_empollones.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Montana.webp" },
{ nombre: "Archie Medes", equipo: "Colegio de Empollones", saga: "GO", posicion: "Defensa", elemento: "Bosque", foto: "medes.webp", logoEquipo: "logo_colegio_empollones.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp" },
{ nombre: "Socrat Eiss", equipo: "Colegio de Empollones", saga: "GO", posicion: "Defensa", elemento: "Aire", foto: "socrat.webp", logoEquipo: "logo_colegio_empollones.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp" },
{ nombre: "Ian Stein", equipo: "Colegio de Empollones", saga: "GO", posicion: "Centrocampista", elemento: "Bosque", foto: "stein.webp", logoEquipo: "logo_colegio_empollones.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp" },
{ nombre: "Ed Ison", equipo: "Colegio de Empollones", saga: "GO", posicion: "Centrocampista", elemento: "Bosque", foto: "ison.webp", logoEquipo: "logo_colegio_empollones.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp" },
{ nombre: "Mitchell Angelio", equipo: "Colegio de Empollones", saga: "GO", posicion: "Centrocampista", elemento: "Aire", foto: "mitchell.webp", logoEquipo: "logo_colegio_empollones.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp" },
{ nombre: "Moe Sart", equipo: "Colegio de Empollones", saga: "GO", posicion: "Delantero", elemento: "Bosque", foto: "sart.webp", logoEquipo: "logo_colegio_empollones.webp", logoSaga: "logo_go.webp", logoPosicion: "FW.webp", logoElemento: "Bosque.webp" },
{ nombre: "Dave Inchy", equipo: "Colegio de Empollones", saga: "GO", posicion: "Centrocampista", elemento: "Bosque", foto: "inchy.webp", logoEquipo: "logo_colegio_empollones.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp" },
{ nombre: "Frank Lyn", equipo: "Colegio de Empollones", saga: "GO", posicion: "Delantero", elemento: "Bosque", foto: "frank.webp", logoEquipo: "logo_colegio_empollones.webp", logoSaga: "logo_go.webp", logoPosicion: "FW.webp", logoElemento: "Bosque.webp" },
{ nombre: "Cooper Nikos", equipo: "Colegio de Empollones", saga: "GO", posicion: "Portero", elemento: "Bosque", foto: "nikos.webp", logoEquipo: "logo_colegio_empollones.webp", logoSaga: "logo_go.webp", logoPosicion: "GK.webp", logoElemento: "Bosque.webp" },
{ nombre: "Leo Gally", equipo: "Colegio de Empollones", saga: "GO", posicion: "Defensa", elemento: "Bosque", foto: "leo.webp", logoEquipo: "logo_colegio_empollones.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp" },
{ nombre: "Desmond Cartes", equipo: "Colegio de Empollones", saga: "GO", posicion: "Centrocampista", elemento: "Montaña", foto: "cartes.webp", logoEquipo: "logo_colegio_empollones.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Montana.webp" },
{ nombre: "Connor Fuschius", equipo: "Colegio de Empollones", saga: "GO", posicion: "Centrocampista", elemento: "Aire", foto: "fuschius.webp", logoEquipo: "logo_colegio_empollones.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp" },
{ nombre: "Dar Wynne", equipo: "Colegio de Empollones", saga: "GO", posicion: "Delantero", elemento: "Montaña", foto: "dar.webp", logoEquipo: "logo_colegio_empollones.webp", logoSaga: "logo_go.webp", logoPosicion: "FW.webp", logoElemento: "Montana.webp" },
{ nombre: "Theo Divine", equipo: "Colegio Monte Olimpo", saga: "GO", posicion: "Portero", elemento: "Montaña", foto: "theia.webp", logoEquipo: "logo_monte_olimpo.webp", logoSaga: "logo_go.webp", logoPosicion: "GK.webp", logoElemento: "Montana.webp" },
{ nombre: "Mnemo Pool", equipo: "Colegio Monte Olimpo", saga: "GO", posicion: "Defensa", elemento: "Aire", foto: "mnemo.webp", logoEquipo: "logo_monte_olimpo.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp" },
{ nombre: "Perses Destroyer", equipo: "Colegio Monte Olimpo", saga: "GO", posicion: "Defensa", elemento: "Montaña", foto: "perses.webp", logoEquipo: "logo_monte_olimpo.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Montana.webp" },
{ nombre: "Iapetus Pierce", equipo: "Colegio Monte Olimpo", saga: "GO", posicion: "Defensa", elemento: "Bosque", foto: "iapetus.webp", logoEquipo: "logo_monte_olimpo.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp" },
{ nombre: "Phoebus Moonlight", equipo: "Colegio Monte Olimpo", saga: "GO", posicion: "Defensa", elemento: "Montaña", foto: "phoebe.webp", logoEquipo: "logo_monte_olimpo.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Montana.webp" },
{ nombre: "Rae Godmother", equipo: "Colegio Monte Olimpo", saga: "GO", posicion: "Centrocampista", elemento: "Fuego", foto: "rhea.webp", logoEquipo: "logo_monte_olimpo.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Fuego.webp" },
{ nombre: "Hyperion Wise", equipo: "Colegio Monte Olimpo", saga: "GO", posicion: "Centrocampista", elemento: "Fuego", foto: "hyperion.webp", logoEquipo: "logo_monte_olimpo.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Fuego.webp" },
{ nombre: "Oceanus Worldstream", equipo: "Colegio Monte Olimpo", saga: "GO", posicion: "Centrocampista", elemento: "Fuego", foto: "oceanus.webp", logoEquipo: "logo_monte_olimpo.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Fuego.webp" },
{ nombre: "Cronus Fourseasons", equipo: "Colegio Monte Olimpo", saga: "GO", posicion: "Centrocampista", elemento: "Fuego", foto: "cronus.webp", logoEquipo: "logo_monte_olimpo.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Fuego.webp" },
{ nombre: "Coeus Heavens", equipo: "Colegio Monte Olimpo", saga: "GO", posicion: "Delantero", elemento: "Aire", foto: "coeus.webp", logoEquipo: "logo_monte_olimpo.webp", logoSaga: "logo_go.webp", logoPosicion: "FW.webp", logoElemento: "Aire.webp" },
{ nombre: "Tet Aqua", equipo: "Colegio Monte Olimpo", saga: "GO", posicion: "Delantero", elemento: "Fuego", foto: "tethys.webp", logoEquipo: "logo_monte_olimpo.webp", logoSaga: "logo_go.webp", logoPosicion: "FW.webp", logoElemento: "Fuego.webp" },
{ nombre: "Eos Dawn", equipo: "Colegio Monte Olimpo", saga: "GO", posicion: "Portero", elemento: "Aire", foto: "eos.webp", logoEquipo: "logo_monte_olimpo.webp", logoSaga: "logo_go.webp", logoPosicion: "GK.webp", logoElemento: "Aire.webp" },
{ nombre: "Pallas Brandish", equipo: "Colegio Monte Olimpo", saga: "GO", posicion: "Defensa", elemento: "Montaña", foto: "pallas.webp", logoEquipo: "logo_monte_olimpo.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Montana.webp" },
{ nombre: "Themis Law", equipo: "Colegio Monte Olimpo", saga: "GO", posicion: "Centrocampista", elemento: "Bosque", foto: "themis.webp", logoEquipo: "logo_monte_olimpo.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp" },
{ nombre: "Atlas Carrier", equipo: "Colegio Monte Olimpo", saga: "GO", posicion: "Delantero", elemento: "Montaña", foto: "atlas.webp", logoEquipo: "logo_monte_olimpo.webp", logoSaga: "logo_go.webp", logoPosicion: "FW.webp", logoElemento: "Montana.webp" },
{ nombre: "Orion Hunter", equipo: "Colegio Monte Olimpo", saga: "GO", posicion: "Centrocampista", elemento: "Aire", foto: "orion.webp", logoEquipo: "logo_monte_olimpo.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp" },
{ nombre: "Aum Nirvana", equipo: "Colegio Poderosa Fe", saga: "GO", posicion: "Portero", elemento: "Aire", foto: "aum.webp", logoEquipo: "logo_poderosa_fe.webp", logoSaga: "logo_go.webp", logoPosicion: "GK.webp", logoElemento: "Aire.webp" },
{ nombre: "Adamant Walhalla", equipo: "Colegio Poderosa Fe", saga: "GO", posicion: "Defensa", elemento: "Aire", foto: "adamant.webp", logoEquipo: "logo_poderosa_fe.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp" },
{ nombre: "Omega Elysium", equipo: "Colegio Poderosa Fe", saga: "GO", posicion: "Defensa", elemento: "Montaña", foto: "omega.webp", logoEquipo: "logo_poderosa_fe.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Montana.webp" },
{ nombre: "Fürimmer Jung", equipo: "Colegio Poderosa Fe", saga: "GO", posicion: "Defensa", elemento: "Bosque", foto: "furimmer.webp", logoEquipo: "logo_poderosa_fe.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp" },
{ nombre: "Zenith Shangrila", equipo: "Colegio Poderosa Fe", saga: "GO", posicion: "Defensa", elemento: "Fuego", foto: "zenith.webp", logoEquipo: "logo_poderosa_fe.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Fuego.webp" },
{ nombre: "Optimum Limbo", equipo: "Colegio Poderosa Fe", saga: "GO", posicion: "Centrocampista", elemento: "Fuego", foto: "optimum.webp", logoEquipo: "logo_poderosa_fe.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Fuego.webp" },
{ nombre: "Panacea Utopia", equipo: "Colegio Poderosa Fe", saga: "GO", posicion: "Centrocampista", elemento: "Aire", foto: "panacea.webp", logoEquipo: "logo_poderosa_fe.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp" },
{ nombre: "Acme Rapture", equipo: "Colegio Poderosa Fe", saga: "GO", posicion: "Centrocampista", elemento: "Bosque", foto: "acme.webp", logoEquipo: "logo_poderosa_fe.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp" },
{ nombre: "Ultima Nextworld", equipo: "Colegio Poderosa Fe", saga: "GO", posicion: "Delantero", elemento: "Aire", foto: "ultima.webp", logoEquipo: "logo_poderosa_fe.webp", logoSaga: "logo_go.webp", logoPosicion: "FW.webp", logoElemento: "Aire.webp" },
{ nombre: "Maxim Millennium", equipo: "Colegio Poderosa Fe", saga: "GO", posicion: "Delantero", elemento: "Bosque", foto: "maxim.webp", logoEquipo: "logo_poderosa_fe.webp", logoSaga: "logo_go.webp", logoPosicion: "FW.webp", logoElemento: "Bosque.webp" },
{ nombre: "Infinity Beyond", equipo: "Colegio Poderosa Fe", saga: "GO", posicion: "Delantero", elemento: "Fuego", foto: "infinity.webp", logoEquipo: "logo_poderosa_fe.webp", logoSaga: "logo_go.webp", logoPosicion: "FW.webp", logoElemento: "Fuego.webp" },
{ nombre: "Apex Paradiso", equipo: "Colegio Poderosa Fe", saga: "GO", posicion: "Portero", elemento: "Fuego", foto: "apex.webp", logoEquipo: "logo_poderosa_fe.webp", logoSaga: "logo_go.webp", logoPosicion: "GK.webp", logoElemento: "Fuego.webp" },
{ nombre: "Pearl Gates", equipo: "Colegio Poderosa Fe", saga: "GO", posicion: "Delantero", elemento: "Aire", foto: "pearl.webp", logoEquipo: "logo_poderosa_fe.webp", logoSaga: "logo_go.webp", logoPosicion: "FW.webp", logoElemento: "Aire.webp" },
{ nombre: "Perpetuo Xanadu", equipo: "Colegio Poderosa Fe", saga: "GO", posicion: "Centrocampista", elemento: "Bosque", foto: "perpetuo.webp", logoEquipo: "logo_poderosa_fe.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp" },
{ nombre: "Sempiterno Bliss", equipo: "Colegio Poderosa Fe", saga: "GO", posicion: "Centrocampista", elemento: "Fuego", foto: "bliss.webp", logoEquipo: "logo_poderosa_fe.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Fuego.webp" },
{ nombre: "Myriad Arcadia", equipo: "Colegio Poderosa Fe", saga: "GO", posicion: "Defensa", elemento: "Bosque", foto: "myriad.webp", logoEquipo: "logo_poderosa_fe.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp" },
{ nombre: "Clem Attish", equipo: "Colegio Ultramegahiedra", saga: "GO", posicion: "Portero", elemento: "Aire", foto: "clem.webp", logoEquipo: "logo_ultramegahiedra.webp", logoSaga: "logo_go.webp", logoPosicion: "GK.webp", logoElemento: "Aire.webp" },
{ nombre: "Tyrian Purpel", equipo: "Colegio Ultramegahiedra", saga: "GO", posicion: "Centrocampista", elemento: "Aire", foto: "tyrian.webp", logoEquipo: "logo_ultramegahiedra.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp" },
{ nombre: "Pike Pollack", equipo: "Colegio Ultramegahiedra", saga: "GO", posicion: "Defensa", elemento: "Aire", foto: "pike.webp", logoEquipo: "logo_ultramegahiedra.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp" },
{ nombre: "Martin Blando", equipo: "Colegio Ultramegahiedra", saga: "GO", posicion: "Defensa", elemento: "Aire", foto: "blando.webp", logoEquipo: "logo_ultramegahiedra.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp" },
{ nombre: "Keane Gardner", equipo: "Colegio Ultramegahiedra", saga: "GO", posicion: "Defensa", elemento: "Aire", foto: "keane.webp", logoEquipo: "logo_ultramegahiedra.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp" },
{ nombre: "Shaun Bonce", equipo: "Colegio Ultramegahiedra", saga: "GO", posicion: "Centrocampista", elemento: "Aire", foto: "bonce.webp", logoEquipo: "logo_ultramegahiedra.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp" },
{ nombre: "Penn Minim", equipo: "Colegio Ultramegahiedra", saga: "GO", posicion: "Centrocampista", elemento: "Aire", foto: "minim.webp", logoEquipo: "logo_ultramegahiedra.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp" },
{ nombre: "Brook Bold", equipo: "Colegio Ultramegahiedra", saga: "GO", posicion: "Centrocampista", elemento: "Aire", foto: "bold.webp", logoEquipo: "logo_ultramegahiedra.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp" },
{ nombre: "Francis Tuffnot", equipo: "Colegio Ultramegahiedra", saga: "GO", posicion: "Defensa", elemento: "Aire", foto: "tuffnot.webp", logoEquipo: "logo_ultramegahiedra.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp" },
{ nombre: "Joshua Bleak", equipo: "Colegio Ultramegahiedra", saga: "GO", posicion: "Delantero", elemento: "Aire", foto: "joshua.webp", logoEquipo: "logo_ultramegahiedra.webp", logoSaga: "logo_go.webp", logoPosicion: "FW.webp", logoElemento: "Aire.webp" },
{ nombre: "Hayden Whyrl", equipo: "Colegio Ultramegahiedra", saga: "GO", posicion: "Delantero", elemento: "Aire", foto: "hayden.webp", logoEquipo: "logo_ultramegahiedra.webp", logoSaga: "logo_go.webp", logoPosicion: "FW.webp", logoElemento: "Aire.webp" },
{ nombre: "Matt Durer", equipo: "Colegio Ultramegahiedra", saga: "GO", posicion: "Portero", elemento: "Aire", foto: "matt.webp", logoEquipo: "logo_ultramegahiedra.webp", logoSaga: "logo_go.webp", logoPosicion: "GK.webp", logoElemento: "Aire.webp" },
{ nombre: "Nixon Earlnight", equipo: "Colegio Ultramegahiedra", saga: "GO", posicion: "Defensa", elemento: "Aire", foto: "nixon.webp", logoEquipo: "logo_ultramegahiedra.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp" },
{ nombre: "Jack Balance", equipo: "Colegio Ultramegahiedra", saga: "GO", posicion: "Centrocampista", elemento: "Aire", foto: "jack_balance.webp", logoEquipo: "logo_ultramegahiedra.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp" },
{ nombre: "Skylar Lepton", equipo: "Colegio Ultramegahiedra", saga: "GO", posicion: "Centrocampista", elemento: "Aire", foto: "skylar.webp", logoEquipo: "logo_ultramegahiedra.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp" },
{ nombre: "Tarquin Orchards", equipo: "Colegio Ultramegahiedra", saga: "GO", posicion: "Delantero", elemento: "Aire", foto: "orchards.webp", logoEquipo: "logo_ultramegahiedra.webp", logoSaga: "logo_go.webp", logoPosicion: "FW.webp", logoElemento: "Aire.webp" },
{ nombre: "Xavier Shotwell", equipo: "Cuerno Demoníaco", saga: "GO", posicion: "Portero", elemento: "Bosque", foto: "shotwell.webp", logoEquipo: "logo_cuerno_demoniaco.webp", logoSaga: "logo_go.webp", logoPosicion: "GK.webp", logoElemento: "Bosque.webp" },
{ nombre: "Crimson Wiseman", equipo: "Cuerno Demoníaco", saga: "GO", posicion: "Defensa", elemento: "Aire", foto: "crimson.webp", logoEquipo: "logo_cuerno_demoniaco.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp" },
{ nombre: "Cirrus Whisp", equipo: "Cuerno Demoníaco", saga: "GO", posicion: "Centrocampista", elemento: "Bosque", foto: "cirrus.webp", logoEquipo: "logo_cuerno_demoniaco.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp" },
{ nombre: "Sandy Dryhill", equipo: "Cuerno Demoníaco", saga: "GO", posicion: "Centrocampista", elemento: "Montaña", foto: "sandy_beach.webp", logoEquipo: "logo_cuerno_demoniaco.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Montana.webp" },
{ nombre: "Dryden Zephyr", equipo: "Cuerno Demoníaco", saga: "GO", posicion: "Centrocampista", elemento: "Montaña", foto: "dryden.webp", logoEquipo: "logo_cuerno_demoniaco.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Montana.webp" },
{ nombre: "Harry Dwind", equipo: "Cuerno Demoníaco", saga: "GO", posicion: "Delantero", elemento: "Bosque", foto: "harry_hopper.webp", logoEquipo: "logo_cuerno_demoniaco.webp", logoSaga: "logo_go.webp", logoPosicion: "FW.webp", logoElemento: "Bosque.webp" },
{ nombre: "Damien Blackloch", equipo: "Cuerno Demoníaco", saga: "GO", posicion: "Delantero", elemento: "Aire", foto: "damien.webp", logoEquipo: "logo_cuerno_demoniaco.webp", logoSaga: "logo_go.webp", logoPosicion: "FW.webp", logoElemento: "Aire.webp" },
{ nombre: "Linden Haregrove", equipo: "Cuerno Demoníaco", saga: "GO", posicion: "Defensa", elemento: "Bosque", foto: "linden.webp", logoEquipo: "logo_cuerno_demoniaco.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp" },
{ nombre: "Keith Wellington", equipo: "Cuerno Demoníaco", saga: "GO", posicion: "Defensa", elemento: "Aire", foto: "keith_claus.webp", logoEquipo: "logo_cuerno_demoniaco.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp" },

{ nombre: "Quentin Cinquedea", equipo: "Dragon Link", saga: "GO", posicion: "Portero", elemento: "Fuego", foto: "cinquedea.webp", logoEquipo: "logo_dragon_link.webp", logoSaga: "logo_go.webp", logoPosicion: "GK.webp", logoElemento: "Fuego.webp" },
{ nombre: "Aimé Quintet", equipo: "Dragon Link", saga: "GO", posicion: "Defensa", elemento: "Aire", foto: "quintet.webp", logoEquipo: "logo_dragon_link.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp" },
{ nombre: "Eljas Viisi", equipo: "Dragon Link", saga: "GO", posicion: "Defensa", elemento: "Aire", foto: "viisi.webp", logoEquipo: "logo_dragon_link.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp" },
{ nombre: "Pentra Chek", equipo: "Dragon Link", saga: "GO", posicion: "Centrocampista", elemento: "Montaña", foto: "pentra.webp", logoEquipo: "logo_dragon_link.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Montana.webp" },
{ nombre: "Federigo Cinco", equipo: "Dragon Link", saga: "GO", posicion: "Centrocampista", elemento: "Bosque", foto: "cinco.webp", logoEquipo: "logo_dragon_link.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp" },
{ nombre: "Ferdinand Delafünfe", equipo: "Dragon Link", saga: "GO", posicion: "Centrocampista", elemento: "Fuego", foto: "delafunfe.webp", logoEquipo: "logo_dragon_link.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Fuego.webp" },
{ nombre: "Quinque Flores", equipo: "Dragon Link", saga: "GO", posicion: "Delantero", elemento: "Aire", foto: "quinque.webp", logoEquipo: "logo_dragon_link.webp", logoSaga: "logo_go.webp", logoPosicion: "FW.webp", logoElemento: "Aire.webp" },
{ nombre: "Jacques Cinquini", equipo: "Dragon Link", saga: "GO", posicion: "Delantero", elemento: "Montaña", foto: "cinquini.webp", logoEquipo: "logo_dragon_link.webp", logoSaga: "logo_go.webp", logoPosicion: "FW.webp", logoElemento: "Montana.webp" },
{ nombre: "Fivier Saviola", equipo: "Dragon Link", saga: "GO", posicion: "Centrocampista", elemento: "Bosque", foto: "fivier.webp", logoEquipo: "logo_dragon_link.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp" },
{ nombre: "David Quintola", equipo: "Dragon Link", saga: "GO", posicion: "Delantero", elemento: "Montaña", foto: "quintola.webp", logoEquipo: "logo_dragon_link.webp", logoSaga: "logo_go.webp", logoPosicion: "FW.webp", logoElemento: "Montana.webp" },
{ nombre: "Erik Pentona", equipo: "Dragon Link", saga: "GO", posicion: "Delantero", elemento: "Montaña", foto: "pentona.webp", logoEquipo: "logo_dragon_link.webp", logoSaga: "logo_go.webp", logoPosicion: "FW.webp", logoElemento: "Montana.webp" },
{ nombre: "Leonidas Epsilon", equipo: "Dragon Link", saga: "GO", posicion: "Portero", elemento: "Fuego", foto: "epsilon.webp", logoEquipo: "logo_dragon_link.webp", logoSaga: "logo_go.webp", logoPosicion: "GK.webp", logoElemento: "Fuego.webp" },
{ nombre: "George Wu", equipo: "Dragon Link", saga: "GO", posicion: "Centrocampista", elemento: "Fuego", foto: "wu.webp", logoEquipo: "logo_dragon_link.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Fuego.webp" },
{ nombre: "Geert Vandevijf", equipo: "Dragon Link", saga: "GO", posicion: "Delantero", elemento: "Fuego", foto: "vandevijf.webp", logoEquipo: "logo_dragon_link.webp", logoSaga: "logo_go.webp", logoPosicion: "FW.webp", logoElemento: "Fuego.webp" },
{ nombre: "Folke Fem", equipo: "Dragon Link", saga: "GO", posicion: "Centrocampista", elemento: "Montaña", foto: "fem.webp", logoEquipo: "logo_dragon_link.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Montana.webp" },
{ nombre: "Naji Khamsa", equipo: "Dragon Link", saga: "GO", posicion: "Defensa", elemento: "Bosque", foto: "khamsa.webp", logoEquipo: "logo_dragon_link.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp" },
{ nombre: "Chuck Pumpkins", equipo: "Edad Dorada", saga: "GO", posicion: "Portero", elemento: "Montaña", foto: "chuck.webp", logoEquipo: "logo_edad_dorada.webp", logoSaga: "logo_go.webp", logoPosicion: "GK.webp", logoElemento: "Montana.webp" },
{ nombre: "Filbert Chestnut", equipo: "Edad Dorada", saga: "GO", posicion: "Defensa", elemento: "Fuego", foto: "filbert.webp", logoEquipo: "logo_edad_dorada.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Fuego.webp" },
{ nombre: "Gadish Oldman", equipo: "Edad Dorada", saga: "GO", posicion: "Defensa", elemento: "Montaña", foto: "gadish.webp", logoEquipo: "logo_edad_dorada.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Montana.webp" },
{ nombre: "Autumn Leaf", equipo: "Edad Dorada", saga: "GO", posicion: "Defensa", elemento: "Bosque", foto: "leaf.webp", logoEquipo: "logo_edad_dorada.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp" },
{ nombre: "Skeeter Hawk", equipo: "Edad Dorada", saga: "GO", posicion: "Centrocampista", elemento: "Aire", foto: "skeeter.webp", logoEquipo: "logo_edad_dorada.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp" },
{ nombre: "Hal Löwén", equipo: "Edad Dorada", saga: "GO", posicion: "Centrocampista", elemento: "Montaña", foto: "lowen.webp", logoEquipo: "logo_edad_dorada.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Montana.webp" },
{ nombre: "Jacko Lantern", equipo: "Edad Dorada", saga: "GO", posicion: "Centrocampista", elemento: "Fuego", foto: "jacko.webp", logoEquipo: "logo_edad_dorada.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Fuego.webp" },
{ nombre: "Guy-Jean Harvestman", equipo: "Edad Dorada", saga: "GO", posicion: "Centrocampista", elemento: "Aire", foto: "guy_jean.webp", logoEquipo: "logo_edad_dorada.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp" },
{ nombre: "Sibylle Equinox", equipo: "Edad Dorada", saga: "GO", posicion: "Delantero", elemento: "Bosque", foto: "sibylle.webp", logoEquipo: "logo_edad_dorada.webp", logoSaga: "logo_go.webp", logoPosicion: "FW.webp", logoElemento: "Bosque.webp" },
{ nombre: "Bobine Apples", equipo: "Edad Dorada", saga: "GO", posicion: "Delantero", elemento: "Aire", foto: "bobine.webp", logoEquipo: "logo_edad_dorada.webp", logoSaga: "logo_go.webp", logoPosicion: "FW.webp", logoElemento: "Aire.webp" },
{ nombre: "Montaña Tábano", equipo: "Equipo B del Instituto Raimon", saga: "GO", posicion: "Portero", elemento: "Aire", foto: "montana.webp", logoEquipo: "logo_raimon_b.webp", logoSaga: "logo_go.webp", logoPosicion: "GK.webp", logoElemento: "Aire.webp" },
{ nombre: "Tom Gato", equipo: "Equipo B del Instituto Raimon", saga: "GO", posicion: "Defensa", elemento: "Bosque", foto: "tom_gato.webp", logoEquipo: "logo_raimon_b.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp" },
{ nombre: "Joaquín Coronado", equipo: "Equipo B del Instituto Raimon", saga: "GO", posicion: "Defensa", elemento: "Fuego", foto: "quini.webp", logoEquipo: "logo_raimon_b.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Fuego.webp" },
{ nombre: "Conant Ó Briain", equipo: "Equipo B del Instituto Raimon", saga: "GO", posicion: "Defensa", elemento: "Bosque", foto: "conant.webp", logoEquipo: "logo_raimon_b.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp" },
{ nombre: "Sirius Starsky", equipo: "Equipo B del Instituto Raimon", saga: "GO", posicion: "Defensa", elemento: "Aire", foto: "sirius.webp", logoEquipo: "logo_raimon_b.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp" },
{ nombre: "Shunsuke Aoyama", equipo: "Equipo B del Instituto Raimon", saga: "GO", posicion: "Centrocampista", elemento: "Bosque", foto: "shun.webp", logoEquipo: "logo_raimon_b.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp" },
{ nombre: "Bucky Woodchuck", equipo: "Equipo B del Instituto Raimon", saga: "GO", posicion: "Centrocampista", elemento: "Montaña", foto: "bucky.webp", logoEquipo: "logo_raimon_b.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Montana.webp" },
{ nombre: "Punkie Mahican", equipo: "Equipo B del Instituto Raimon", saga: "GO", posicion: "Centrocampista", elemento: "Montaña", foto: "punkie.webp", logoEquipo: "logo_raimon_b.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Montana.webp" },
{ nombre: "Hugues Baudet", equipo: "Equipo B del Instituto Raimon", saga: "GO", posicion: "Centrocampista", elemento: "Aire", foto: "hugh.webp", logoEquipo: "logo_raimon_b.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp" },
{ nombre: "Jagur Meister", equipo: "Equipo B del Instituto Raimon", saga: "GO", posicion: "Delantero", elemento: "Fuego", foto: "jagur.webp", logoEquipo: "logo_raimon_b.webp", logoSaga: "logo_go.webp", logoPosicion: "FW.webp", logoElemento: "Fuego.webp" },
{ nombre: "Friedrich Schiller", equipo: "Equipo B del Instituto Raimon", saga: "GO", posicion: "Delantero", elemento: "Fuego", foto: "friedrich.webp", logoEquipo: "logo_raimon_b.webp", logoSaga: "logo_go.webp", logoPosicion: "FW.webp", logoElemento: "Fuego.webp" },
{ nombre: "Jared Dapplegrey", equipo: "Garras del Sur", saga: "GO", posicion: "Defensa", elemento: "Fuego", foto: "dapple.webp", logoEquipo: "logo_garras_del_sur.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Fuego.webp" },
{ nombre: "Gamal Everlast", equipo: "Garras del Sur", saga: "GO", posicion: "Centrocampista", elemento: "Fuego", foto: "gamal.webp", logoEquipo: "logo_garras_del_sur.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Fuego.webp" },
{ nombre: "Solomon Roundhay", equipo: "Garras del Sur", saga: "GO", posicion: "Delantero", elemento: "Aire", foto: "solomon.webp", logoEquipo: "logo_garras_del_sur.webp", logoSaga: "logo_go.webp", logoPosicion: "FW.webp", logoElemento: "Aire.webp" },

{ nombre: "Vivian Doosley", equipo: "Inazuma Kids FC (GO)", saga: "GO", posicion: "Portero", elemento: "Fuego", foto: "vivian.webp", logoEquipo: "logo_inazuma_kids_fc_go.webp", logoSaga: "logo_go.webp", logoPosicion: "GK.webp", logoElemento: "Fuego.webp" },
{ nombre: "Sean Muller", equipo: "Inazuma Kids FC (GO)", saga: "GO", posicion: "Defensa", elemento: "Montaña", foto: "sean.webp", logoEquipo: "logo_inazuma_kids_fc_go.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Montana.webp" },
{ nombre: "Abe Roof", equipo: "Inazuma Kids FC (GO)", saga: "GO", posicion: "Defensa", elemento: "Bosque", foto: "abe.webp", logoEquipo: "logo_inazuma_kids_fc_go.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp" },
{ nombre: "Buck Tucker", equipo: "Inazuma Kids FC (GO)", saga: "GO", posicion: "Defensa", elemento: "Aire", foto: "tucker.webp", logoEquipo: "logo_inazuma_kids_fc_go.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp" },
{ nombre: "Edward Headwood", equipo: "Inazuma Kids FC (GO)", saga: "GO", posicion: "Defensa", elemento: "Bosque", foto: "edward.webp", logoEquipo: "logo_inazuma_kids_fc_go.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp" },
{ nombre: "Ricky Shea", equipo: "Inazuma Kids FC (GO)", saga: "GO", posicion: "Centrocampista", elemento: "Fuego", foto: "ricky.webp", logoEquipo: "logo_inazuma_kids_fc_go.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Fuego.webp" },
{ nombre: "Felix Higgins", equipo: "Inazuma Kids FC (GO)", saga: "GO", posicion: "Centrocampista", elemento: "Bosque", foto: "felix.webp", logoEquipo: "logo_inazuma_kids_fc_go.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp" },
{ nombre: "Warren Cool", equipo: "Inazuma Kids FC (GO)", saga: "GO", posicion: "Delantero", elemento: "Bosque", foto: "warren.webp", logoEquipo: "logo_inazuma_kids_fc_go.webp", logoSaga: "logo_go.webp", logoPosicion: "FW.webp", logoElemento: "Bosque.webp" },
{ nombre: "Keeley Hall", equipo: "Inazuma Kids FC (GO)", saga: "GO", posicion: "Centrocampista", elemento: "Montaña", foto: "keeley.webp", logoEquipo: "logo_inazuma_kids_fc_go.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Montana.webp" },
{ nombre: "Walt Riverside", equipo: "Inazuma Kids FC (GO)", saga: "GO", posicion: "Centrocampista", elemento: "Aire", foto: "walt.webp", logoEquipo: "logo_inazuma_kids_fc_go.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp" },
{ nombre: "Elizabeth Buble", equipo: "Inazuma Kids FC (GO)", saga: "GO", posicion: "Delantero", elemento: "Fuego", foto: "elizabeth.webp", logoEquipo: "logo_inazuma_kids_fc_go.webp", logoSaga: "logo_go.webp", logoPosicion: "FW.webp", logoElemento: "Fuego.webp" },
{ nombre: "Titch Allhare", equipo: "Inazuma Kids FC (GO)", saga: "GO", posicion: "Portero", elemento: "Bosque", foto: "titch.webp", logoEquipo: "logo_inazuma_kids_fc_go.webp", logoSaga: "logo_go.webp", logoPosicion: "GK.webp", logoElemento: "Bosque.webp" },
{ nombre: "Puck Fishley", equipo: "Inazuma Kids FC (GO)", saga: "GO", posicion: "Centrocampista", elemento: "Bosque", foto: "puck.webp", logoEquipo: "logo_inazuma_kids_fc_go.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp" },
{ nombre: "Reed Maind", equipo: "Inazuma Kids FC (GO)", saga: "GO", posicion: "Centrocampista", elemento: "Montaña", foto: "reed.webp", logoEquipo: "logo_inazuma_kids_fc_go.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Montana.webp" },
{ nombre: "Jacqueline Rabbit", equipo: "Inazuma Kids FC (GO)", saga: "GO", posicion: "Delantero", elemento: "Bosque", foto: "jacqueline.webp", logoEquipo: "logo_inazuma_kids_fc_go.webp", logoSaga: "logo_go.webp", logoPosicion: "FW.webp", logoElemento: "Bosque.webp" },
{ nombre: "Bert Trapper", equipo: "Inazuma Kids FC (GO)", saga: "GO", posicion: "Defensa", elemento: "Aire", foto: "trapper.webp", logoEquipo: "logo_inazuma_kids_fc_go.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp" },

{ nombre: "Wolfe Whyte", equipo: "Instituto Alpino (GO)", saga: "GO", posicion: "Portero", elemento: "Aire", foto: "wolfe.webp", logoEquipo: "logo_alpino_go.webp", logoSaga: "logo_go.webp", logoPosicion: "GK.webp", logoElemento: "Aire.webp" },
{ nombre: "Sascha Kotch", equipo: "Instituto Alpino (GO)", saga: "GO", posicion: "Defensa", elemento: "Aire", foto: "sasquatch.webp", logoEquipo: "logo_alpino_go.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp" },
{ nombre: "Guy l'Acier", equipo: "Instituto Alpino (GO)", saga: "GO", posicion: "Defensa", elemento: "Montaña", foto: "guy.webp", logoEquipo: "logo_alpino_go.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Montana.webp" },
{ nombre: "Matther Horne", equipo: "Instituto Alpino (GO)", saga: "GO", posicion: "Defensa", elemento: "Bosque", foto: "matther.webp", logoEquipo: "logo_alpino_go.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp" },
{ nombre: "Iggie Loo", equipo: "Instituto Alpino (GO)", saga: "GO", posicion: "Defensa", elemento: "Aire", foto: "iggie.webp", logoEquipo: "logo_alpino_go.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp" },
{ nombre: "Bob Sled", equipo: "Instituto Alpino (GO)", saga: "GO", posicion: "Centrocampista", elemento: "Fuego", foto: "bob.webp", logoEquipo: "logo_alpino_go.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Fuego.webp" },
{ nombre: "Blain Chills", equipo: "Instituto Alpino (GO)", saga: "GO", posicion: "Centrocampista", elemento: "Fuego", foto: "blain.webp", logoEquipo: "logo_alpino_go.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Fuego.webp" },
{ nombre: "Art Tundra", equipo: "Instituto Alpino (GO)", saga: "GO", posicion: "Centrocampista", elemento: "Aire", foto: "tundra.webp", logoEquipo: "logo_alpino_go.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp" },
{ nombre: "Borel Aurora", equipo: "Instituto Alpino (GO)", saga: "GO", posicion: "Centrocampista", elemento: "Bosque", foto: "borel.webp", logoEquipo: "logo_alpino_go.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp" },
{ nombre: "Njord Snio", equipo: "Instituto Alpino (GO)", saga: "GO", posicion: "Delantero", elemento: "Aire", foto: "njord.webp", logoEquipo: "logo_alpino_go.webp", logoSaga: "logo_go.webp", logoPosicion: "FW.webp", logoElemento: "Aire.webp" },
{ nombre: "Yule Hoarfrost", equipo: "Instituto Alpino (GO)", saga: "GO", posicion: "Delantero", elemento: "Bosque", foto: "yule.webp", logoEquipo: "logo_alpino_go.webp", logoSaga: "logo_go.webp", logoPosicion: "FW.webp", logoElemento: "Bosque.webp" },
{ nombre: "Suno Aisu", equipo: "Instituto Alpino (GO)", saga: "GO", posicion: "Portero", elemento: "Montaña", foto: "suno.webp", logoEquipo: "logo_alpino_go.webp", logoSaga: "logo_go.webp", logoPosicion: "GK.webp", logoElemento: "Montana.webp" },
{ nombre: "Himesh Himalaya", equipo: "Instituto Alpino (GO)", saga: "GO", posicion: "Defensa", elemento: "Bosque", foto: "himalaya.webp", logoEquipo: "logo_alpino_go.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp" },
{ nombre: "Blake Wintry", equipo: "Instituto Alpino (GO)", saga: "GO", posicion: "Centrocampista", elemento: "Montaña", foto: "blake.webp", logoEquipo: "logo_alpino_go.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Montana.webp" },
{ nombre: "Fritz Brisk", equipo: "Instituto Alpino (GO)", saga: "GO", posicion: "Centrocampista", elemento: "Aire", foto: "brisk.webp", logoEquipo: "logo_alpino_go.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp" },
{ nombre: "Grisley Bear", equipo: "Instituto Alpino (GO)", saga: "GO", posicion: "Delantero", elemento: "Fuego", foto: "grizzly.webp", logoEquipo: "logo_alpino_go.webp", logoSaga: "logo_go.webp", logoPosicion: "FW.webp", logoElemento: "Fuego.webp" },

{ nombre: "Abram Cadabra", equipo: "Instituto Espejismo", saga: "GO", posicion: "Portero", elemento: "Montaña", foto: "cadabra.webp", logoEquipo: "logo_espejismo.webp", logoSaga: "logo_go.webp", logoPosicion: "GK.webp", logoElemento: "Montana.webp" },
{ nombre: "Jaymes Randie", equipo: "Instituto Espejismo", saga: "GO", posicion: "Defensa", elemento: "Bosque", foto: "jaymes.webp", logoEquipo: "logo_espejismo.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp" },
{ nombre: "Daffyd Blayne", equipo: "Instituto Espejismo", saga: "GO", posicion: "Defensa", elemento: "Fuego", foto: "daffyd.webp", logoEquipo: "logo_espejismo.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Fuego.webp" },
{ nombre: "Al Kazam", equipo: "Instituto Espejismo", saga: "GO", posicion: "Defensa", elemento: "Montaña", foto: "kazam.webp", logoEquipo: "logo_espejismo.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Montana.webp" },
{ nombre: "Sigfryd Roi", equipo: "Instituto Espejismo", saga: "GO", posicion: "Defensa", elemento: "Montaña", foto: "sigfryd.webp", logoEquipo: "logo_espejismo.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Montana.webp" },
{ nombre: "Dave Coppfielder", equipo: "Instituto Espejismo", saga: "GO", posicion: "Centrocampista", elemento: "Aire", foto: "copper.webp", logoEquipo: "logo_espejismo.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp" },
{ nombre: "Launce Berton", equipo: "Instituto Espejismo", saga: "GO", posicion: "Centrocampista", elemento: "Aire", foto: "launce.webp", logoEquipo: "logo_espejismo.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp" },
{ nombre: "Ledger Demain", equipo: "Instituto Espejismo", saga: "GO", posicion: "Centrocampista", elemento: "Bosque", foto: "ledger.webp", logoEquipo: "logo_espejismo.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp" },
{ nombre: "Harrold Houdini", equipo: "Instituto Espejismo", saga: "GO", posicion: "Centrocampista", elemento: "Bosque", foto: "houdini.webp", logoEquipo: "logo_espejismo.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp" },
{ nombre: "Hocus Sesame", equipo: "Instituto Espejismo", saga: "GO", posicion: "Delantero", elemento: "Fuego", foto: "hocus.webp", logoEquipo: "logo_espejismo.webp", logoSaga: "logo_go.webp", logoPosicion: "FW.webp", logoElemento: "Fuego.webp" },
{ nombre: "Pocus Sesame", equipo: "Instituto Espejismo", saga: "GO", posicion: "Delantero", elemento: "Bosque", foto: "pocus.webp", logoEquipo: "logo_espejismo.webp", logoSaga: "logo_go.webp", logoPosicion: "FW.webp", logoElemento: "Bosque.webp" },
{ nombre: "Pen Teller", equipo: "Instituto Espejismo", saga: "GO", posicion: "Portero", elemento: "Aire", foto: "pen.webp", logoEquipo: "logo_espejismo.webp", logoSaga: "logo_go.webp", logoPosicion: "GK.webp", logoElemento: "Aire.webp" },
{ nombre: "Petey Sorcar", equipo: "Instituto Espejismo", saga: "GO", posicion: "Defensa", elemento: "Montaña", foto: "petey.webp", logoEquipo: "logo_espejismo.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Montana.webp" },
{ nombre: "Trump Loyal", equipo: "Instituto Espejismo", saga: "GO", posicion: "Centrocampista", elemento: "Montaña", foto: "loyal.webp", logoEquipo: "logo_espejismo.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Montana.webp" },
{ nombre: "Daren Blakh", equipo: "Instituto Espejismo", saga: "GO", posicion: "Delantero", elemento: "Aire", foto: "daren.webp", logoEquipo: "logo_espejismo.webp", logoSaga: "logo_go.webp", logoPosicion: "FW.webp", logoElemento: "Aire.webp" },
{ nombre: "Billy Lingsoo", equipo: "Instituto Espejismo", saga: "GO", posicion: "Delantero", elemento: "Fuego", foto: "lingsoo.webp", logoEquipo: "logo_espejismo.webp", logoSaga: "logo_go.webp", logoPosicion: "FW.webp", logoElemento: "Fuego.webp" },
{ nombre: "Strom Boojum", equipo: "Instituto Kirkwood (GO)", saga: "GO", posicion: "Portero", elemento: "Montaña", foto: "strom.webp", logoEquipo: "logo_kirkwood_go.webp", logoSaga: "logo_go.webp", logoPosicion: "GK.webp", logoElemento: "Montana.webp" },
{ nombre: "Dock Hickory", equipo: "Instituto Kirkwood (GO)", saga: "GO", posicion: "Defensa", elemento: "Bosque", foto: "dock.webp", logoEquipo: "logo_kirkwood_go.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp" },
{ nombre: "Bourne Birch", equipo: "Instituto Kirkwood (GO)", saga: "GO", posicion: "Defensa", elemento: "Bosque", foto: "bourne.webp", logoEquipo: "logo_kirkwood_go.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp" },
{ nombre: "Flynt Pine", equipo: "Instituto Kirkwood (GO)", saga: "GO", posicion: "Defensa", elemento: "Fuego", foto: "flynt.webp", logoEquipo: "logo_kirkwood_go.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Fuego.webp" },
{ nombre: "Trent Poplar", equipo: "Instituto Kirkwood (GO)", saga: "GO", posicion: "Defensa", elemento: "Bosque", foto: "trent.webp", logoEquipo: "logo_kirkwood_go.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp" },
{ nombre: "River Willows", equipo: "Instituto Kirkwood (GO)", saga: "GO", posicion: "Centrocampista", elemento: "Aire", foto: "willows.webp", logoEquipo: "logo_kirkwood_go.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp" },
{ nombre: "Beck Heath", equipo: "Instituto Kirkwood (GO)", saga: "GO", posicion: "Centrocampista", elemento: "Aire", foto: "beck_heath.webp", logoEquipo: "logo_kirkwood_go.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp" },
{ nombre: "Brook Linden", equipo: "Instituto Kirkwood (GO)", saga: "GO", posicion: "Centrocampista", elemento: "Fuego", foto: "brook_linden.webp", logoEquipo: "logo_kirkwood_go.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Fuego.webp" },
{ nombre: "Bay Laurel", equipo: "Instituto Kirkwood (GO)", saga: "GO", posicion: "Centrocampista", elemento: "Montaña", foto: "bay.webp", logoEquipo: "logo_kirkwood_go.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Montana.webp" },
{ nombre: "Langford Ash", equipo: "Instituto Kirkwood (GO)", saga: "GO", posicion: "Delantero", elemento: "Montaña", foto: "langford.webp", logoEquipo: "logo_kirkwood_go.webp", logoSaga: "logo_go.webp", logoPosicion: "FW.webp", logoElemento: "Montana.webp" },
{ nombre: "Escott Aspen", equipo: "Instituto Kirkwood (GO)", saga: "GO", posicion: "Delantero", elemento: "Fuego", foto: "escott.webp", logoEquipo: "logo_kirkwood_go.webp", logoSaga: "logo_go.webp", logoPosicion: "FW.webp", logoElemento: "Fuego.webp" },
{ nombre: "Maxwell Mahogany", equipo: "Instituto Kirkwood (GO)", saga: "GO", posicion: "Portero", elemento: "Fuego", foto: "maxwell.webp", logoEquipo: "logo_kirkwood_go.webp", logoSaga: "logo_go.webp", logoPosicion: "GK.webp", logoElemento: "Fuego.webp" },
{ nombre: "Bradford Ash", equipo: "Instituto Kirkwood (GO)", saga: "GO", posicion: "Delantero", elemento: "Montaña", foto: "bradford.webp", logoEquipo: "logo_kirkwood_go.webp", logoSaga: "logo_go.webp", logoPosicion: "FW.webp", logoElemento: "Montana.webp" },
{ nombre: "Calder Elm", equipo: "Instituto Kirkwood (GO)", saga: "GO", posicion: "Delantero", elemento: "Aire", foto: "calder.webp", logoEquipo: "logo_kirkwood_go.webp", logoSaga: "logo_go.webp", logoPosicion: "FW.webp", logoElemento: "Aire.webp" },
{ nombre: "Laike Alder", equipo: "Instituto Kirkwood (GO)", saga: "GO", posicion: "Defensa", elemento: "Montaña", foto: "laike.webp", logoEquipo: "logo_kirkwood_go.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Montana.webp" },
{ nombre: "Tahoma Sequoia", equipo: "Instituto Kirkwood (GO)", saga: "GO", posicion: "Centrocampista", elemento: "Bosque", foto: "tahoma.webp", logoEquipo: "logo_kirkwood_go.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp" },

{ nombre: "Samguk Han", equipo: "Instituto Raimon (GO)", saga: "GO", posicion: "Portero", elemento: "Fuego", foto: "samguk.webp", logoEquipo: "logo_raimon_go.webp", logoSaga: "logo_go.webp", logoPosicion: "GK.webp", logoElemento: "Fuego.webp" },
{ nombre: "Subaru Honda", equipo: "Instituto Raimon (GO)", saga: "GO", posicion: "Defensa", elemento: "Montaña", foto: "subaru.webp", logoEquipo: "logo_raimon_go.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Montana.webp" },
{ nombre: "Gabriel García", equipo: "Instituto Raimon (GO)", saga: "GO", posicion: "Defensa", elemento: "Bosque", foto: "gabi.webp", logoEquipo: "logo_raimon_go.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp" },
{ nombre: "Wanli Changcheng", equipo: "Instituto Raimon (GO)", saga: "GO", posicion: "Defensa", elemento: "Montaña", foto: "wan_chang.webp", logoEquipo: "logo_raimon_go.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Montana.webp" },
{ nombre: "Jean-Pierre Lapin", equipo: "Instituto Raimon (GO)", saga: "GO", posicion: "Portero", elemento: "Montaña", foto: "jp.webp", logoEquipo: "logo_raimon_go.webp", logoSaga: "logo_go.webp", logoPosicion: "GK.webp", logoElemento: "Montana.webp" },
{ nombre: "Adé Kébé", equipo: "Instituto Raimon (GO)", saga: "GO", posicion: "Centrocampista", elemento: "Aire", foto: "ade.webp", logoEquipo: "logo_raimon_go.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp" },
{ nombre: "Eugene Peabody", equipo: "Instituto Raimon (GO)", saga: "GO", posicion: "Centrocampista", elemento: "Aire", foto: "eugene.webp", logoEquipo: "logo_raimon_go.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp" },
{ nombre: "Arion Sherwind", equipo: "Instituto Raimon (GO)", saga: "GO", posicion: "Centrocampista", elemento: "Aire", foto: "arion.webp", logoEquipo: "logo_raimon_go.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp" },
{ nombre: "Riccardo Di Rigo", equipo: "Instituto Raimon (GO)", saga: "GO", posicion: "Centrocampista", elemento: "Bosque", foto: "riccardo.webp", logoEquipo: "logo_raimon_go.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp" },
{ nombre: "Michael Ballzack", equipo: "Instituto Raimon (GO)", saga: "GO", posicion: "Delantero", elemento: "Montaña", foto: "michael.webp", logoEquipo: "logo_raimon_go.webp", logoSaga: "logo_go.webp", logoPosicion: "FW.webp", logoElemento: "Montana.webp" },
{ nombre: "Ryoma Nishiki", equipo: "Instituto Raimon (GO)", saga: "GO", posicion: "Centrocampista", elemento: "Montaña", foto: "roma.webp", logoEquipo: "logo_raimon_go.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Montana.webp" },
{ nombre: "Aitor Cazador", equipo: "Instituto Raimon (GO)", saga: "GO", posicion: "Defensa", elemento: "Bosque", foto: "aitor.webp", logoEquipo: "logo_raimon_go.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp" },
{ nombre: "Lucian Dark", equipo: "Instituto Raimon (GO)", saga: "GO", posicion: "Delantero", elemento: "Bosque", foto: "lucian.webp", logoEquipo: "logo_raimon_go.webp", logoSaga: "logo_go.webp", logoPosicion: "FW.webp", logoElemento: "Bosque.webp" },
{ nombre: "Sven Johansson", equipo: "Instituto Raimon (GO)", saga: "GO", posicion: "Defensa", elemento: "Fuego", foto: "sven.webp", logoEquipo: "logo_raimon_go.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Fuego.webp" },
{ nombre: "Lars Dijkstra", equipo: "Instituto Raimon (GO)", saga: "GO", posicion: "Centrocampista", elemento: "Aire", foto: "lars.webp", logoEquipo: "logo_raimon_go.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp" },
{ nombre: "Doug McArthur", equipo: "Instituto Raimon (GO)", saga: "GO", posicion: "Delantero", elemento: "Aire", foto: "doug.webp", logoEquipo: "logo_raimon_go.webp", logoSaga: "logo_go.webp", logoPosicion: "FW.webp", logoElemento: "Aire.webp" },

{ nombre: "Ringo Saturn", equipo: "Instituto Universal", saga: "GO", posicion: "Portero", elemento: "Montaña", foto: "saturn.webp", logoEquipo: "logo_universal.webp", logoSaga: "logo_go.webp", logoPosicion: "GK.webp", logoElemento: "Montana.webp" },
{ nombre: "Auberon Ouranos", equipo: "Instituto Universal", saga: "GO", posicion: "Defensa", elemento: "Bosque", foto: "ouranos.webp", logoEquipo: "logo_universal.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp" },
{ nombre: "Manning Moon", equipo: "Instituto Universal", saga: "GO", posicion: "Defensa", elemento: "Bosque", foto: "manning.webp", logoEquipo: "logo_universal.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp" },
{ nombre: "Terran Gaea", equipo: "Instituto Universal", saga: "GO", posicion: "Defensa", elemento: "Montaña", foto: "gaea.webp", logoEquipo: "logo_universal.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Montana.webp" },
{ nombre: "Crateris Mercury", equipo: "Instituto Universal", saga: "GO", posicion: "Defensa", elemento: "Aire", foto: "crateris_mercury.webp", logoEquipo: "logo_universal.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp" },
{ nombre: "Nix Pluto", equipo: "Instituto Universal", saga: "GO", posicion: "Centrocampista", elemento: "Fuego", foto: "pluto.webp", logoEquipo: "logo_universal.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Fuego.webp" },
{ nombre: "Neith Venus", equipo: "Instituto Universal", saga: "GO", posicion: "Centrocampista", elemento: "Bosque", foto: "venus.webp", logoEquipo: "logo_universal.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp" },
{ nombre: "Callis Jove", equipo: "Instituto Universal", saga: "GO", posicion: "Centrocampista", elemento: "Montaña", foto: "jove.webp", logoEquipo: "logo_universal.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Montana.webp" },
{ nombre: "Deimos Mars", equipo: "Instituto Universal", saga: "GO", posicion: "Centrocampista", elemento: "Fuego", foto: "mars.webp", logoEquipo: "logo_universal.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Fuego.webp" },
{ nombre: "Triton Nettuno", equipo: "Instituto Universal", saga: "GO", posicion: "Delantero", elemento: "Aire", foto: "nettuno.webp", logoEquipo: "logo_universal.webp", logoSaga: "logo_go.webp", logoPosicion: "FW.webp", logoElemento: "Aire.webp" },
{ nombre: "Sol Daystar", equipo: "Instituto Universal", saga: "GO", posicion: "Delantero", elemento: "Fuego", foto: "sol.webp", logoEquipo: "logo_universal.webp", logoSaga: "logo_go.webp", logoPosicion: "FW.webp", logoElemento: "Fuego.webp" },
{ nombre: "Astro Ceres", equipo: "Instituto Universal", saga: "GO", posicion: "Portero", elemento: "Aire", foto: "ceres.webp", logoEquipo: "logo_universal.webp", logoSaga: "logo_go.webp", logoPosicion: "GK.webp", logoElemento: "Aire.webp" },
{ nombre: "Chiron Vestal", equipo: "Instituto Universal", saga: "GO", posicion: "Delantero", elemento: "Montaña", foto: "vestal.webp", logoEquipo: "logo_universal.webp", logoSaga: "logo_go.webp", logoPosicion: "FW.webp", logoElemento: "Montana.webp" },
{ nombre: "Xeno Eris", equipo: "Instituto Universal", saga: "GO", posicion: "Centrocampista", elemento: "Bosque", foto: "eris.webp", logoEquipo: "logo_universal.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp" },
{ nombre: "Namak Haumea", equipo: "Instituto Universal", saga: "GO", posicion: "Defensa", elemento: "Aire", foto: "haumea.webp", logoEquipo: "logo_universal.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp" },
{ nombre: "Mac Emake", equipo: "Instituto Universal", saga: "GO", posicion: "Defensa", elemento: "Montaña", foto: "emake.webp", logoEquipo: "logo_universal.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Montana.webp" },
{ nombre: "Albion Lumina", equipo: "Luz Eterna", saga: "GO", posicion: "Portero", elemento: "Montaña", foto: "albion.webp", logoEquipo: "logo_luz_eterna.webp", logoSaga: "logo_go.webp", logoPosicion: "GK.webp", logoElemento: "Montana.webp" },
{ nombre: "Candido Glow", equipo: "Luz Eterna", saga: "GO", posicion: "Defensa", elemento: "Bosque", foto: "candido.webp", logoEquipo: "logo_luz_eterna.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp" },
{ nombre: "Dwight Whittaker", equipo: "Luz Eterna", saga: "GO", posicion: "Defensa", elemento: "Montaña", foto: "dwight.webp", logoEquipo: "logo_luz_eterna.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Montana.webp" },
{ nombre: "Beamer Daye", equipo: "Luz Eterna", saga: "GO", posicion: "Defensa", elemento: "Fuego", foto: "beamer.webp", logoEquipo: "logo_luz_eterna.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Fuego.webp" },
{ nombre: "Chandler Blanc", equipo: "Luz Eterna", saga: "GO", posicion: "Centrocampista", elemento: "Bosque", foto: "chandler.webp", logoEquipo: "logo_luz_eterna.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp" },
{ nombre: "Beacon Noor", equipo: "Luz Eterna", saga: "GO", posicion: "Centrocampista", elemento: "Aire", foto: "beacon.webp", logoEquipo: "logo_luz_eterna.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp" },
{ nombre: "Dawntavius Spectrum", equipo: "Luz Eterna", saga: "GO", posicion: "Centrocampista", elemento: "Bosque", foto: "spectrum.webp", logoEquipo: "logo_luz_eterna.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp" },
{ nombre: "Brighton Spark", equipo: "Luz Eterna", saga: "GO", posicion: "Centrocampista", elemento: "Bosque", foto: "brighton.webp", logoEquipo: "logo_luz_eterna.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp" },
{ nombre: "Laban Lux", equipo: "Luz Eterna", saga: "GO", posicion: "Centrocampista", elemento: "Aire", foto: "laban.webp", logoEquipo: "logo_luz_eterna.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp" },
{ nombre: "Bai Long", equipo: "Luz Eterna", saga: "GO", posicion: "Delantero", elemento: "Aire", foto: "bai_long.webp", logoEquipo: "logo_luz_eterna.webp", logoSaga: "logo_go.webp", logoPosicion: "FW.webp", logoElemento: "Aire.webp" },
{ nombre: "Filbert Weissman", equipo: "Luz Eterna", saga: "GO", posicion: "Delantero", elemento: "Montaña", foto: "weissman.webp", logoEquipo: "logo_luz_eterna.webp", logoSaga: "logo_go.webp", logoPosicion: "FW.webp", logoElemento: "Montana.webp" },
{ nombre: "Lance Speares", equipo: "Orden de los Caballeros Templarios", saga: "GO", posicion: "Portero", elemento: "Fuego", foto: "lance.webp", logoEquipo: "logo_caballeros_templarios.webp", logoSaga: "logo_go.webp", logoPosicion: "GK.webp", logoElemento: "Fuego.webp" },
{ nombre: "Clay Moor", equipo: "Orden de los Caballeros Templarios", saga: "GO", posicion: "Defensa", elemento: "Bosque", foto: "clay.webp", logoEquipo: "logo_caballeros_templarios.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp" },
{ nombre: "Nun Chuck", equipo: "Orden de los Caballeros Templarios", saga: "GO", posicion: "Defensa", elemento: "Montaña", foto: "nun.webp", logoEquipo: "logo_caballeros_templarios.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Montana.webp" },
{ nombre: "Dirk Anlace", equipo: "Orden de los Caballeros Templarios", saga: "GO", posicion: "Defensa", elemento: "Bosque", foto: "dirk_anlace.webp", logoEquipo: "logo_caballeros_templarios.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp" },
{ nombre: "Spike Stiletto", equipo: "Orden de los Caballeros Templarios", saga: "GO", posicion: "Defensa", elemento: "Aire", foto: "stiletto.webp", logoEquipo: "logo_caballeros_templarios.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp" },
{ nombre: "Jack Knife", equipo: "Orden de los Caballeros Templarios", saga: "GO", posicion: "Centrocampista", elemento: "Montaña", foto: "knife.webp", logoEquipo: "logo_caballeros_templarios.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Montana.webp" },
{ nombre: "Bilbo Baton", equipo: "Orden de los Caballeros Templarios", saga: "GO", posicion: "Centrocampista", elemento: "Bosque", foto: "bilbo.webp", logoEquipo: "logo_caballeros_templarios.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp" },
{ nombre: "Bayonet Gunne", equipo: "Orden de los Caballeros Templarios", saga: "GO", posicion: "Centrocampista", elemento: "Aire", foto: "bayonet.webp", logoEquipo: "logo_caballeros_templarios.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp" },
{ nombre: "Howie Itzer", equipo: "Orden de los Caballeros Templarios", saga: "GO", posicion: "Delantero", elemento: "Bosque", foto: "howie.webp", logoEquipo: "logo_caballeros_templarios.webp", logoSaga: "logo_go.webp", logoPosicion: "FW.webp", logoElemento: "Bosque.webp" },
{ nombre: "Victor Blade", equipo: "Orden de los Caballeros Templarios", saga: "GO", posicion: "Delantero", elemento: "Fuego", foto: "victor.webp", logoEquipo: "logo_caballeros_templarios.webp", logoSaga: "logo_go.webp", logoPosicion: "FW.webp", logoElemento: "Fuego.webp" },
{ nombre: "Flam Berger", equipo: "Orden de los Caballeros Templarios", saga: "GO", posicion: "Delantero", elemento: "Fuego", foto: "flam.webp", logoEquipo: "logo_caballeros_templarios.webp", logoSaga: "logo_go.webp", logoPosicion: "FW.webp", logoElemento: "Fuego.webp" },
{ nombre: "Matt Chetty", equipo: "Orden de los Caballeros Templarios", saga: "GO", posicion: "Portero", elemento: "Aire", foto: "chetty.webp", logoEquipo: "logo_caballeros_templarios.webp", logoSaga: "logo_go.webp", logoPosicion: "GK.webp", logoElemento: "Aire.webp" },
{ nombre: "Harold Shields", equipo: "Orden de los Caballeros Templarios", saga: "GO", posicion: "Delantero", elemento: "Montaña", foto: "shields.webp", logoEquipo: "logo_caballeros_templarios.webp", logoSaga: "logo_go.webp", logoPosicion: "FW.webp", logoElemento: "Montana.webp" },
{ nombre: "Hal Byrd", equipo: "Orden de los Caballeros Templarios", saga: "GO", posicion: "Centrocampista", elemento: "Bosque", foto: "hal.webp", logoEquipo: "logo_caballeros_templarios.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp" },
{ nombre: "Morgan Stern", equipo: "Orden de los Caballeros Templarios", saga: "GO", posicion: "Defensa", elemento: "Montaña", foto: "morgan.webp", logoEquipo: "logo_caballeros_templarios.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Montana.webp" },
{ nombre: "Roman Ballista", equipo: "Orden de los Caballeros Templarios", saga: "GO", posicion: "Centrocampista", elemento: "Aire", foto: "roman.webp", logoEquipo: "logo_caballeros_templarios.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp" },
{ nombre: "Nero Night", equipo: "Oscuridad Antigua", saga: "GO", posicion: "Portero", elemento: "Fuego", foto: "night.webp", logoEquipo: "logo_oscuridad_antigua.webp", logoSaga: "logo_go.webp", logoPosicion: "GK.webp", logoElemento: "Fuego.webp" },
{ nombre: "Morris Moore", equipo: "Oscuridad Antigua", saga: "GO", posicion: "Defensa", elemento: "Bosque", foto: "morris.webp", logoEquipo: "logo_oscuridad_antigua.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp" },
{ nombre: "Jet Onyx", equipo: "Oscuridad Antigua", saga: "GO", posicion: "Defensa", elemento: "Aire", foto: "onyx.webp", logoEquipo: "logo_oscuridad_antigua.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp" },
{ nombre: "Cole Ebony", equipo: "Oscuridad Antigua", saga: "GO", posicion: "Defensa", elemento: "Fuego", foto: "ebony.webp", logoEquipo: "logo_oscuridad_antigua.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Fuego.webp" },
{ nombre: "Blake Obscura", equipo: "Oscuridad Antigua", saga: "GO", posicion: "Defensa", elemento: "Bosque", foto: "obscura.webp", logoEquipo: "logo_oscuridad_antigua.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp" },
{ nombre: "Shady Shwartz", equipo: "Oscuridad Antigua", saga: "GO", posicion: "Centrocampista", elemento: "Montaña", foto: "shady.webp", logoEquipo: "logo_oscuridad_antigua.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Montana.webp" },
{ nombre: "Goth Grimshaw", equipo: "Oscuridad Antigua", saga: "GO", posicion: "Centrocampista", elemento: "Aire", foto: "goth.webp", logoEquipo: "logo_oscuridad_antigua.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp" },
{ nombre: "Duff Dooley", equipo: "Oscuridad Antigua", saga: "GO", posicion: "Centrocampista", elemento: "Montaña", foto: "duff.webp", logoEquipo: "logo_oscuridad_antigua.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Montana.webp" },
{ nombre: "Tynan Crowe", equipo: "Oscuridad Antigua", saga: "GO", posicion: "Centrocampista", elemento: "Montaña", foto: "tynan.webp", logoEquipo: "logo_oscuridad_antigua.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Montana.webp" },
{ nombre: "Yang", equipo: "Oscuridad Antigua", saga: "GO", posicion: "Delantero", elemento: "Montaña", foto: "yang.webp", logoEquipo: "logo_oscuridad_antigua.webp", logoSaga: "logo_go.webp", logoPosicion: "FW.webp", logoElemento: "Montana.webp" },
{ nombre: "Tezcat", equipo: "Oscuridad Antigua", saga: "GO", posicion: "Delantero", elemento: "Bosque", foto: "tezcat.webp", logoEquipo: "logo_oscuridad_antigua.webp", logoSaga: "logo_go.webp", logoPosicion: "FW.webp", logoElemento: "Bosque.webp" },
{ nombre: "Preston Princeton", equipo: "Royal Academy (GO)", saga: "GO", posicion: "Portero", elemento: "Aire", foto: "preston_princeton.webp", logoEquipo: "logo_royal_academy_go.webp", logoSaga: "logo_go.webp", logoPosicion: "GK.webp", logoElemento: "Aire.webp" },
{ nombre: "Duke Dartmouth", equipo: "Royal Academy (GO)", saga: "GO", posicion: "Defensa", elemento: "Montaña", foto: "dartmouth.webp", logoEquipo: "logo_royal_academy_go.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Montana.webp" },
{ nombre: "Baron Oxford", equipo: "Royal Academy (GO)", saga: "GO", posicion: "Defensa", elemento: "Montaña", foto: "oxford.webp", logoEquipo: "logo_royal_academy_go.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Montana.webp" },
{ nombre: "Cameron Cambridge", equipo: "Royal Academy (GO)", saga: "GO", posicion: "Defensa", elemento: "Bosque", foto: "cambridge.webp", logoEquipo: "logo_royal_academy_go.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp" },
{ nombre: "Dracon Yale", equipo: "Royal Academy (GO)", saga: "GO", posicion: "Defensa", elemento: "Aire", foto: "yale.webp", logoEquipo: "logo_royal_academy_go.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp" },
{ nombre: "Caesar Cornell", equipo: "Royal Academy (GO)", saga: "GO", posicion: "Centrocampista", elemento: "Aire", foto: "cornell.webp", logoEquipo: "logo_royal_academy_go.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp" },
{ nombre: "Hampton Harvard", equipo: "Royal Academy (GO)", saga: "GO", posicion: "Centrocampista", elemento: "Aire", foto: "harvard.webp", logoEquipo: "logo_royal_academy_go.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp" },
{ nombre: "Earl Eton", equipo: "Royal Academy (GO)", saga: "GO", posicion: "Centrocampista", elemento: "Bosque", foto: "eton.webp", logoEquipo: "logo_royal_academy_go.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp" },
{ nombre: "Sterling Stanford", equipo: "Royal Academy (GO)", saga: "GO", posicion: "Centrocampista", elemento: "Bosque", foto: "stanford.webp", logoEquipo: "logo_royal_academy_go.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp" },
{ nombre: "Colby Columbia", equipo: "Royal Academy (GO)", saga: "GO", posicion: "Delantero", elemento: "Fuego", foto: "columbia.webp", logoEquipo: "logo_royal_academy_go.webp", logoSaga: "logo_go.webp", logoPosicion: "FW.webp", logoElemento: "Fuego.webp" },
{ nombre: "Rex Remington", equipo: "Royal Academy (GO)", saga: "GO", posicion: "Delantero", elemento: "Montaña", foto: "remington.webp", logoEquipo: "logo_royal_academy_go.webp", logoSaga: "logo_go.webp", logoPosicion: "FW.webp", logoElemento: "Montana.webp" },
{ nombre: "Fred Featherstonhaugh", equipo: "Royal Academy (GO)", saga: "GO", posicion: "Portero", elemento: "Montaña", foto: "fanshaw.webp", logoEquipo: "logo_royal_academy_go.webp", logoSaga: "logo_go.webp", logoPosicion: "GK.webp", logoElemento: "Montana.webp" },
{ nombre: "Arthur Ascot", equipo: "Royal Academy (GO)", saga: "GO", posicion: "Defensa", elemento: "Aire", foto: "ascot.webp", logoEquipo: "logo_royal_academy_go.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp" },
{ nombre: "Stuart St. John", equipo: "Royal Academy (GO)", saga: "GO", posicion: "Defensa", elemento: "Bosque", foto: "st_john.webp", logoEquipo: "logo_royal_academy_go.webp", logoSaga: "logo_go.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp" },
{ nombre: "Wenceslas Wales", equipo: "Royal Academy (GO)", saga: "GO", posicion: "Delantero", elemento: "Fuego", foto: "wales.webp", logoEquipo: "logo_royal_academy_go.webp", logoSaga: "logo_go.webp", logoPosicion: "FW.webp", logoElemento: "Fuego.webp" },
{ nombre: "Yorick York", equipo: "Royal Academy (GO)", saga: "GO", posicion: "Centrocampista", elemento: "Montaña", foto: "york.webp", logoEquipo: "logo_royal_academy_go.webp", logoSaga: "logo_go.webp", logoPosicion: "MD.webp", logoElemento: "Montana.webp" },
{ nombre: "Biggsy", equipo: "Los Arions", saga: "Chrono Stones", posicion: "Portero", elemento: "Bosque", foto: "biggsy.webp", logoEquipo: "logo_los_arions.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "PR.webp", logoElemento: "Bosque.webp" },
{ nombre: "Smiley", equipo: "Los Arions", saga: "Chrono Stones", posicion: "Defensa", elemento: "Bosque", foto: "smiley.webp", logoEquipo: "logo_los_arions.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp" },
{ nombre: "Skinny", equipo: "Los Arions", saga: "Chrono Stones", posicion: "Defensa", elemento: "Bosque", foto: "skinny.webp", logoEquipo: "logo_los_arions.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp" },
{ nombre: "Smarty", equipo: "Los Arions", saga: "Chrono Stones", posicion: "Defensa", elemento: "Bosque", foto: "smarty.webp", logoEquipo: "logo_los_arions.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp" },
{ nombre: "Chunky", equipo: "Los Arions", saga: "Chrono Stones", posicion: "Defensa", elemento: "Bosque", foto: "chunky.webp", logoEquipo: "logo_los_arions.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp" },
{ nombre: "Tiny", equipo: "Los Arions", saga: "Chrono Stones", posicion: "Mediocampista", elemento: "Bosque", foto: "tiny.webp", logoEquipo: "logo_los_arions.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp" },
{ nombre: "Hairy", equipo: "Los Arions", saga: "Chrono Stones", posicion: "Mediocampista", elemento: "Bosque", foto: "hairy.webp", logoEquipo: "logo_los_arions.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp" },
{ nombre: "Spikey", equipo: "Los Arions", saga: "Chrono Stones", posicion: "Mediocampista", elemento: "Bosque", foto: "spikey.webp", logoEquipo: "logo_los_arions.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp" },
{ nombre: "Creepy", equipo: "Los Arions", saga: "Chrono Stones", posicion: "Delantero", elemento: "Bosque", foto: "creepy.webp", logoEquipo: "logo_los_arions.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "DL.webp", logoElemento: "Bosque.webp" },
{ nombre: "Fei Rune", equipo: "Los Arions", saga: "Chrono Stones", posicion: "Delantero", elemento: "Bosque", foto: "fei.webp", logoEquipo: "logo_los_arions.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "DL.webp", logoElemento: "Bosque.webp" },
{ nombre: "Hotel", equipo: "Protocolo Omega", saga: "Chrono Stones", posicion: "Portero", elemento: "Montaña", foto: "hotel.webp", logoEquipo: "logo_protocolo_omega.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "PR.webp", logoElemento: "Montana.webp" },
{ nombre: "Oscar", equipo: "Protocolo Omega", saga: "Chrono Stones", posicion: "Defensa", elemento: "Montaña", foto: "oscar.webp", logoEquipo: "logo_protocolo_omega.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "DF.webp", logoElemento: "Montana.webp" },
{ nombre: "Eco", equipo: "Protocolo Omega", saga: "Chrono Stones", posicion: "Defensa", elemento: "Bosque", foto: "eco.webp", logoEquipo: "logo_protocolo_omega.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp" },
{ nombre: "Golf", equipo: "Protocolo Omega", saga: "Chrono Stones", posicion: "Defensa", elemento: "Aire", foto: "golf.webp", logoEquipo: "logo_protocolo_omega.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp" },
{ nombre: "Charlie", equipo: "Protocolo Omega", saga: "Chrono Stones", posicion: "Mediocampista", elemento: "Fuego", foto: "charlie.webp", logoEquipo: "logo_protocolo_omega.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "MD.webp", logoElemento: "Fuego.webp" },
{ nombre: "Lima", equipo: "Protocolo Omega", saga: "Chrono Stones", posicion: "Mediocampista", elemento: "Aire", foto: "lima.webp", logoEquipo: "logo_protocolo_omega.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp" },
{ nombre: "Bravo", equipo: "Protocolo Omega", saga: "Chrono Stones", posicion: "Mediocampista", elemento: "Montaña", foto: "bravo.webp", logoEquipo: "logo_protocolo_omega.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "MD.webp", logoElemento: "Montana.webp" },
{ nombre: "India", equipo: "Protocolo Omega", saga: "Chrono Stones", posicion: "Mediocampista", elemento: "Fuego", foto: "india.webp", logoEquipo: "logo_protocolo_omega.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "MD.webp", logoElemento: "Fuego.webp" },
{ nombre: "Julieta", equipo: "Protocolo Omega", saga: "Chrono Stones", posicion: "Delantero", elemento: "Aire", foto: "julieta.webp", logoEquipo: "logo_protocolo_omega.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "DL.webp", logoElemento: "Aire.webp" },
{ nombre: "Alfa", equipo: "Protocolo Omega", saga: "Chrono Stones", posicion: "Delantero", elemento: "Fuego", foto: "alfa.webp", logoEquipo: "logo_protocolo_omega.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "DL.webp", logoElemento: "Fuego.webp" },
{ nombre: "Mike", equipo: "Protocolo Omega", saga: "Chrono Stones", posicion: "Delantero", elemento: "Bosque", foto: "mike.webp", logoEquipo: "logo_protocolo_omega.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "DL.webp", logoElemento: "Bosque.webp" },
{ nombre: "Uniform", equipo: "Protocolo Omega", saga: "Chrono Stones", posicion: "Portero", elemento: "Montaña", foto: "uniform.webp", logoEquipo: "logo_protocolo_omega.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "PR.webp", logoElemento: "Montana.webp" },
{ nombre: "Tango", equipo: "Protocolo Omega", saga: "Chrono Stones", posicion: "Defensa", elemento: "Fuego", foto: "tango.webp", logoEquipo: "logo_protocolo_omega.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "DF.webp", logoElemento: "Fuego.webp" },
{ nombre: "Zulu", equipo: "Protocolo Omega", saga: "Chrono Stones", posicion: "Mediocampista", elemento: "Montaña", foto: "zulu.webp", logoEquipo: "logo_protocolo_omega.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "MD.webp", logoElemento: "Montana.webp" },
{ nombre: "X-Ray", equipo: "Protocolo Omega", saga: "Chrono Stones", posicion: "Delantero", elemento: "Bosque", foto: "xray.webp", logoEquipo: "logo_protocolo_omega.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "DL.webp", logoElemento: "Bosque.webp" },
{ nombre: "Delta", equipo: "Protocolo Omega", saga: "Chrono Stones", posicion: "Delantero", elemento: "Aire", foto: "delta.webp", logoEquipo: "logo_protocolo_omega.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "DL.webp", logoElemento: "Aire.webp" },
{ nombre: "Kilo", equipo: "Protocolo Omega 2.0", saga: "Chrono Stones", posicion: "Defensa", elemento: "Bosque", foto: "kilo.webp", logoEquipo: "logo_protocolo_omega_2_0.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp" },
{ nombre: "Foxtrot", equipo: "Protocolo Omega 2.0", saga: "Chrono Stones", posicion: "Mediocampista", elemento: "Aire", foto: "foxtrot.webp", logoEquipo: "logo_protocolo_omega_2_0.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp" },
{ nombre: "Noviembre", equipo: "Protocolo Omega 2.0", saga: "Chrono Stones", posicion: "Mediocampista", elemento: "Fuego", foto: "noviembre.webp", logoEquipo: "logo_protocolo_omega_2_0.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "MD.webp", logoElemento: "Fuego.webp" },
{ nombre: "Beta", equipo: "Protocolo Omega 2.0", saga: "Chrono Stones", posicion: "Delantero", elemento: "Aire", foto: "beta.webp", logoEquipo: "logo_protocolo_omega_2_0.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "DL.webp", logoElemento: "Aire.webp" },
{ nombre: "Norimaru Gazen", equipo: "Banda del Ciervo Blanco", saga: "Chrono Stones", posicion: "Portero", elemento: "Montaña", foto: "norimaru.webp", logoEquipo: "logo_banda_del_ciervo_blanco.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "PR.webp", logoElemento: "Montana.webp" },
{ nombre: "Sokichi Kitagami", equipo: "Banda del Ciervo Blanco", saga: "Chrono Stones", posicion: "Defensa", elemento: "Fuego", foto: "sokichi.webp", logoEquipo: "logo_banda_del_ciervo_blanco.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "DF.webp", logoElemento: "Fuego.webp" },
{ nombre: "Hoichiro Ashiguro", equipo: "Banda del Ciervo Blanco", saga: "Chrono Stones", posicion: "Defensa", elemento: "Montaña", foto: "hoichiro.webp", logoEquipo: "logo_banda_del_ciervo_blanco.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "DF.webp", logoElemento: "Montana.webp" },
{ nombre: "Hanbee Yabe", equipo: "Banda del Ciervo Blanco", saga: "Chrono Stones", posicion: "Defensa", elemento: "Fuego", foto: "hanbee.webp", logoEquipo: "logo_banda_del_ciervo_blanco.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "DF.webp", logoElemento: "Fuego.webp" },
{ nombre: "Ikkatsu Kano", equipo: "Banda del Ciervo Blanco", saga: "Chrono Stones", posicion: "Mediocampista", elemento: "Montaña", foto: "ikkatsu.webp", logoEquipo: "logo_banda_del_ciervo_blanco.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "MD.webp", logoElemento: "Montana.webp" },
{ nombre: "Denbee Asama", equipo: "Banda del Ciervo Blanco", saga: "Chrono Stones", posicion: "Mediocampista", elemento: "Aire", foto: "denbee.webp", logoEquipo: "logo_banda_del_ciervo_blanco.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp" },
{ nombre: "Ginji Santetsu", equipo: "Banda del Ciervo Blanco", saga: "Chrono Stones", posicion: "Mediocampista", elemento: "Bosque", foto: "ginji.webp", logoEquipo: "logo_banda_del_ciervo_blanco.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp" },
{ nombre: "Denrai Ochimura", equipo: "Banda del Ciervo Blanco", saga: "Chrono Stones", posicion: "Mediocampista", elemento: "Montaña", foto: "denrai.webp", logoEquipo: "logo_banda_del_ciervo_blanco.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "MD.webp", logoElemento: "Montana.webp" },
{ nombre: "Senji Kudo", equipo: "Banda del Ciervo Blanco", saga: "Chrono Stones", posicion: "Mediocampista", elemento: "Fuego", foto: "senji.webp", logoEquipo: "logo_banda_del_ciervo_blanco.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "MD.webp", logoElemento: "Fuego.webp" },
{ nombre: "Taian Inaba", equipo: "Banda del Ciervo Blanco", saga: "Chrono Stones", posicion: "Delantero", elemento: "Aire", foto: "taian.webp", logoEquipo: "logo_banda_del_ciervo_blanco.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "DL.webp", logoElemento: "Aire.webp" },
{ nombre: "Korin Maebayashi", equipo: "Banda del Ciervo Blanco", saga: "Chrono Stones", posicion: "Delantero", elemento: "Bosque", foto: "korin.webp", logoEquipo: "logo_banda_del_ciervo_blanco.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "DL.webp", logoElemento: "Bosque.webp" },
{ nombre: "Mikimaru Ujiki", equipo: "Banda del Ciervo Blanco", saga: "Chrono Stones", posicion: "Portero", elemento: "Bosque", foto: "mikimaru.webp", logoEquipo: "logo_banda_del_ciervo_blanco.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "PR.webp", logoElemento: "Bosque.webp" },
{ nombre: "Doshin Yomoyama", equipo: "Banda del Ciervo Blanco", saga: "Chrono Stones", posicion: "Defensa", elemento: "Fuego", foto: "doshin.webp", logoEquipo: "logo_banda_del_ciervo_blanco.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "DF.webp", logoElemento: "Fuego.webp" },
{ nombre: "Tenkei Yazu", equipo: "Banda del Ciervo Blanco", saga: "Chrono Stones", posicion: "Mediocampista", elemento: "Aire", foto: "tenkei.webp", logoEquipo: "logo_banda_del_ciervo_blanco.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp" },
{ nombre: "Hokuro Ayabe", equipo: "Banda del Ciervo Blanco", saga: "Chrono Stones", posicion: "Delantero", elemento: "Fuego", foto: "hokuro.webp", logoEquipo: "logo_banda_del_ciervo_blanco.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "DL.webp", logoElemento: "Fuego.webp" },
{ nombre: "Kaburo Hayama", equipo: "Banda del Ciervo Blanco", saga: "Chrono Stones", posicion: "Delantero", elemento: "Aire", foto: "kaburo.webp", logoEquipo: "logo_banda_del_ciervo_blanco.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "DL.webp", logoElemento: "Aire.webp" },
{ nombre: "Eka", equipo: "Zanark Domain", saga: "Chrono Stones", posicion: "Portero", elemento: "Aire", foto: "eka.webp", logoEquipo: "logo_zanark_domain.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "PR.webp", logoElemento: "Aire.webp" },
{ nombre: "Dva", equipo: "Zanark Domain", saga: "Chrono Stones", posicion: "Defensa", elemento: "Bosque", foto: "dva.webp", logoEquipo: "logo_zanark_domain.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp" },
{ nombre: "Tyrah", equipo: "Zanark Domain", saga: "Chrono Stones", posicion: "Defensa", elemento: "Fuego", foto: "tyrah.webp", logoEquipo: "logo_zanark_domain.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "DF.webp", logoElemento: "Fuego.webp" },
{ nombre: "Catvari", equipo: "Zanark Domain", saga: "Chrono Stones", posicion: "Defensa", elemento: "Montaña", foto: "catvari.webp", logoEquipo: "logo_zanark_domain.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "DF.webp", logoElemento: "Montana.webp" },
{ nombre: "Panca", equipo: "Zanark Domain", saga: "Chrono Stones", posicion: "Mediocampista", elemento: "Aire", foto: "panca.webp", logoEquipo: "logo_zanark_domain.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp" },
{ nombre: "Sas", equipo: "Zanark Domain", saga: "Chrono Stones", posicion: "Mediocampista", elemento: "Bosque", foto: "sas.webp", logoEquipo: "logo_zanark_domain.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp" },
{ nombre: "Sapta", equipo: "Zanark Domain", saga: "Chrono Stones", posicion: "Mediocampista", elemento: "Fuego", foto: "sapta.webp", logoEquipo: "logo_zanark_domain.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "MD.webp", logoElemento: "Fuego.webp" },
{ nombre: "Asta", equipo: "Zanark Domain", saga: "Chrono Stones", posicion: "Mediocampista", elemento: "Montaña", foto: "asta.webp", logoEquipo: "logo_zanark_domain.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "MD.webp", logoElemento: "Montana.webp" },
{ nombre: "Navan", equipo: "Zanark Domain", saga: "Chrono Stones", posicion: "Delantero", elemento: "Aire", foto: "navan.webp", logoEquipo: "logo_zanark_domain.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "DL.webp", logoElemento: "Aire.webp" },
{ nombre: "Zanark Avalonic", equipo: "Zanark Domain", saga: "Chrono Stones", posicion: "Delantero", elemento: "Montaña", foto: "zanark.webp", logoEquipo: "logo_zanark_domain.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "DL.webp", logoElemento: "Montana.webp" },
{ nombre: "Dasan", equipo: "Zanark Domain", saga: "Chrono Stones", posicion: "Delantero", elemento: "Fuego", foto: "dasan.webp", logoEquipo: "logo_zanark_domain.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "DL.webp", logoElemento: "Fuego.webp" },
{ nombre: "Sata", equipo: "Zanark Domain", saga: "Chrono Stones", posicion: "Portero", elemento: "Bosque", foto: "sata.webp", logoEquipo: "logo_zanark_domain.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "PR.webp", logoElemento: "Bosque.webp" },
{ nombre: "Sahasra", equipo: "Zanark Domain", saga: "Chrono Stones", posicion: "Defensa", elemento: "Fuego", foto: "sahasra.webp", logoEquipo: "logo_zanark_domain.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "DF.webp", logoElemento: "Fuego.webp" },
{ nombre: "Ayuta", equipo: "Zanark Domain", saga: "Chrono Stones", posicion: "Mediocampista", elemento: "Aire", foto: "ayuta.webp", logoEquipo: "logo_zanark_domain.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp" },
{ nombre: "Laksha", equipo: "Zanark Domain", saga: "Chrono Stones", posicion: "Delantero", elemento: "Montaña", foto: "laksha.webp", logoEquipo: "logo_zanark_domain.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "DL.webp", logoElemento: "Montana.webp" },
{ nombre: "Niyuta", equipo: "Zanark Domain", saga: "Chrono Stones", posicion: "Delantero", elemento: "Bosque", foto: "niyuta.webp", logoEquipo: "logo_zanark_domain.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "DL.webp", logoElemento: "Bosque.webp" },
{ nombre: "Romeo", equipo: "Protocolo Omega 3.0", saga: "Chrono Stones", posicion: "Portero", elemento: "Aire", foto: "romeo.webp", logoEquipo: "logo_protocolo_omega_3_0.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "PR.webp", logoElemento: "Aire.webp" },
{ nombre: "Papa", equipo: "Protocolo Omega 3.0", saga: "Chrono Stones", posicion: "Defensa", elemento: "Fuego", foto: "papa.webp", logoEquipo: "logo_protocolo_omega_3_0.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "DF.webp", logoElemento: "Fuego.webp" },
{ nombre: "Quebec", equipo: "Protocolo Omega 3.0", saga: "Chrono Stones", posicion: "Mediocampista", elemento: "Montaña", foto: "quebec.webp", logoEquipo: "logo_protocolo_omega_3_0.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "MD.webp", logoElemento: "Montana.webp" },
{ nombre: "Sierra", equipo: "Protocolo Omega 3.0", saga: "Chrono Stones", posicion: "Mediocampista", elemento: "Bosque", foto: "sierra.webp", logoEquipo: "logo_protocolo_omega_3_0.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp" },
{ nombre: "Gamma", equipo: "Protocolo Omega 3.0", saga: "Chrono Stones", posicion: "Delantero", elemento: "Bosque", foto: "gamma.webp", logoEquipo: "logo_protocolo_omega_3_0.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "DL.webp", logoElemento: "Bosque.webp" },
{ nombre: "Vee Wai", equipo: "Equipo Excelente", saga: "Chrono Stones", posicion: "Portero", elemento: "Bosque", foto: "wai.webp", logoEquipo: "logo_equipo_excelente.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "PR.webp", logoElemento: "Bosque.webp" },
{ nombre: "Dee Vee", equipo: "Equipo Excelente", saga: "Chrono Stones", posicion: "Defensa", elemento: "Fuego", foto: "vee.webp", logoEquipo: "logo_equipo_excelente.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "DF.webp", logoElemento: "Fuego.webp" },
{ nombre: "Ayt Bee", equipo: "Equipo Excelente", saga: "Chrono Stones", posicion: "Defensa", elemento: "Aire", foto: "ayt.webp", logoEquipo: "logo_equipo_excelente.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp" },
{ nombre: "En Sicks", equipo: "Equipo Excelente", saga: "Chrono Stones", posicion: "Defensa", elemento: "Bosque", foto: "sicks.webp", logoEquipo: "logo_equipo_excelente.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp" },
{ nombre: "Wun Ell", equipo: "Equipo Excelente", saga: "Chrono Stones", posicion: "Mediocampista", elemento: "Bosque", foto: "ell.webp", logoEquipo: "logo_equipo_excelente.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp" },
{ nombre: "Zed Kyu", equipo: "Equipo Excelente", saga: "Chrono Stones", posicion: "Mediocampista", elemento: "Aire", foto: "zed.webp", logoEquipo: "logo_equipo_excelente.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp" },
{ nombre: "Kay Zirro", equipo: "Equipo Excelente", saga: "Chrono Stones", posicion: "Mediocampista", elemento: "Fuego", foto: "kay.webp", logoEquipo: "logo_equipo_excelente.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "MD.webp", logoElemento: "Fuego.webp" },
{ nombre: "Cee Eff", equipo: "Equipo Excelente", saga: "Chrono Stones", posicion: "Mediocampista", elemento: "Montaña", foto: "eff.webp", logoEquipo: "logo_equipo_excelente.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "MD.webp", logoElemento: "Montana.webp" },
{ nombre: "Ar Ecks", equipo: "Equipo Excelente", saga: "Chrono Stones", posicion: "Mediocampista", elemento: "Montaña", foto: "ar.webp", logoEquipo: "logo_equipo_excelente.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "MD.webp", logoElemento: "Montana.webp" },
{ nombre: "Em Tee", equipo: "Equipo Excelente", saga: "Chrono Stones", posicion: "Delantero", elemento: "Montaña", foto: "tee.webp", logoEquipo: "logo_equipo_excelente.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "DL.webp", logoElemento: "Montana.webp" },
{ nombre: "Ough Cee", equipo: "Equipo Excelente", saga: "Chrono Stones", posicion: "Delantero", elemento: "Fuego", foto: "cee.webp", logoEquipo: "logo_equipo_excelente.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "DL.webp", logoElemento: "Fuego.webp" },
{ nombre: "Jay Yuu", equipo: "Equipo Excelente", saga: "Chrono Stones", posicion: "Portero", elemento: "Fuego", foto: "yuu.webp", logoEquipo: "logo_equipo_excelente.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "PR.webp", logoElemento: "Fuego.webp" },
{ nombre: "Faiv Ess", equipo: "Equipo Excelente", saga: "Chrono Stones", posicion: "Defensa", elemento: "Fuego", foto: "ess.webp", logoEquipo: "logo_equipo_excelente.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "DF.webp", logoElemento: "Fuego.webp" },
{ nombre: "Tu Eigh", equipo: "Equipo Excelente", saga: "Chrono Stones", posicion: "Mediocampista", elemento: "Bosque", foto: "eigh.webp", logoEquipo: "logo_equipo_excelente.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp" },
{ nombre: "Aye Nort", equipo: "Equipo Excelente", saga: "Chrono Stones", posicion: "Delantero", elemento: "Montaña", foto: "nort.webp", logoEquipo: "logo_equipo_excelente.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "DL.webp", logoElemento: "Montana.webp" },
{ nombre: "Ji Tenn", equipo: "Equipo Excelente", saga: "Chrono Stones", posicion: "Delantero", elemento: "Aire", foto: "tenn.webp", logoEquipo: "logo_equipo_excelente.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "DL.webp", logoElemento: "Aire.webp" },
{ nombre: "Feduhm", equipo: "Zan", saga: "Chrono Stones", posicion: "Portero", elemento: "Aire", foto: "feduhm.webp", logoEquipo: "logo_zan.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "PR.webp", logoElemento: "Aire.webp" },
{ nombre: "Tsync", equipo: "Zan", saga: "Chrono Stones", posicion: "Defensa", elemento: "Fuego", foto: "tsync.webp", logoEquipo: "logo_zan.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "DF.webp", logoElemento: "Fuego.webp" },
{ nombre: "Driss", equipo: "Zan", saga: "Chrono Stones", posicion: "Defensa", elemento: "Bosque", foto: "driss.webp", logoEquipo: "logo_zan.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp" },
{ nombre: "Ludeau", equipo: "Zan", saga: "Chrono Stones", posicion: "Defensa", elemento: "Montaña", foto: "ludeau.webp", logoEquipo: "logo_zan.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "DF.webp", logoElemento: "Montana.webp" },
{ nombre: "Deos", equipo: "Zan", saga: "Chrono Stones", posicion: "Mediocampista", elemento: "Montaña", foto: "deos.webp", logoEquipo: "logo_zan.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "MD.webp", logoElemento: "Montana.webp" },
{ nombre: "Grigham", equipo: "Zan", saga: "Chrono Stones", posicion: "Mediocampista", elemento: "Aire", foto: "grigham.webp", logoEquipo: "logo_zan.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp" },
{ nombre: "Zatang", equipo: "Zan", saga: "Chrono Stones", posicion: "Mediocampista", elemento: "Fuego", foto: "zatang.webp", logoEquipo: "logo_zan.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "MD.webp", logoElemento: "Fuego.webp" },
{ nombre: "Rodh", equipo: "Zan", saga: "Chrono Stones", posicion: "Mediocampista", elemento: "Aire", foto: "rodh.webp", logoEquipo: "logo_zan.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp" },
{ nombre: "Djibz", equipo: "Zan", saga: "Chrono Stones", posicion: "Mediocampista", elemento: "Montaña", foto: "djibz.webp", logoEquipo: "logo_zan.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "MD.webp", logoElemento: "Montana.webp" },
{ nombre: "Garreau", equipo: "Zan", saga: "Chrono Stones", posicion: "Mediocampista", elemento: "Montaña", foto: "garreau.webp", logoEquipo: "logo_zan.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "MD.webp", logoElemento: "Montana.webp" },
{ nombre: "Steiyah", equipo: "Zan", saga: "Chrono Stones", posicion: "Portero", elemento: "Montaña", foto: "steiyah.webp", logoEquipo: "logo_zan.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "PR.webp", logoElemento: "Montana.webp" },
{ nombre: "Mhadoor", equipo: "Zan", saga: "Chrono Stones", posicion: "Defensa", elemento: "Montaña", foto: "mhadoor.webp", logoEquipo: "logo_zan.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "DF.webp", logoElemento: "Montana.webp" },
{ nombre: "Heyze", equipo: "Zan", saga: "Chrono Stones", posicion: "Mediocampista", elemento: "Aire", foto: "heyze.webp", logoEquipo: "logo_zan.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp" },
{ nombre: "Kuhrach", equipo: "Zan", saga: "Chrono Stones", posicion: "Mediocampista", elemento: "Fuego", foto: "kuhrach.webp", logoEquipo: "logo_zan.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "MD.webp", logoElemento: "Fuego.webp" },
{ nombre: "Torhm", equipo: "Zan", saga: "Chrono Stones", posicion: "Delantero", elemento: "Bosque", foto: "torhm.webp", logoEquipo: "logo_zan.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "DL.webp", logoElemento: "Bosque.webp" },
{ nombre: "Bhufa", equipo: "Gir", saga: "Chrono Stones", posicion: "Portero", elemento: "Aire", foto: "bhufa.webp", logoEquipo: "logo_gir.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "PR.webp", logoElemento: "Aire.webp" },
{ nombre: "Zohtan", equipo: "Gir", saga: "Chrono Stones", posicion: "Defensa", elemento: "Montaña", foto: "zohtan.webp", logoEquipo: "logo_gir.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "DF.webp", logoElemento: "Montana.webp" },
{ nombre: "Mustah", equipo: "Gir", saga: "Chrono Stones", posicion: "Defensa", elemento: "Fuego", foto: "mustah.webp", logoEquipo: "logo_gir.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "DF.webp", logoElemento: "Fuego.webp" },
{ nombre: "Mohrir", equipo: "Gir", saga: "Chrono Stones", posicion: "Defensa", elemento: "Bosque", foto: "mohrir.webp", logoEquipo: "logo_gir.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp" },
{ nombre: "Ghimus", equipo: "Gir", saga: "Chrono Stones", posicion: "Mediocampista", elemento: "Montaña", foto: "ghimus.webp", logoEquipo: "logo_gir.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "MD.webp", logoElemento: "Montana.webp" },
{ nombre: "Tzeikh", equipo: "Gir", saga: "Chrono Stones", posicion: "Mediocampista", elemento: "Montaña", foto: "tzeikh.webp", logoEquipo: "logo_gir.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "MD.webp", logoElemento: "Montana.webp" },
{ nombre: "Miehd", equipo: "Gir", saga: "Chrono Stones", posicion: "Mediocampista", elemento: "Aire", foto: "miehd.webp", logoEquipo: "logo_gir.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp" },
{ nombre: "Mehr", equipo: "Gir", saga: "Chrono Stones", posicion: "Mediocampista", elemento: "Aire", foto: "mehr.webp", logoEquipo: "logo_gir.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp" },
{ nombre: "Ghiris", equipo: "Gir", saga: "Chrono Stones", posicion: "Mediocampista", elemento: "Fuego", foto: "ghiris.webp", logoEquipo: "logo_gir.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "MD.webp", logoElemento: "Fuego.webp" },
{ nombre: "Chell", equipo: "Gir", saga: "Chrono Stones", posicion: "Delantero", elemento: "Aire", foto: "chell.webp", logoEquipo: "logo_gir.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "DL.webp", logoElemento: "Aire.webp" },
{ nombre: "Zetoh", equipo: "Gir", saga: "Chrono Stones", posicion: "Delantero", elemento: "Fuego", foto: "zetoh.webp", logoEquipo: "logo_gir.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "DL.webp", logoElemento: "Fuego.webp" },
{ nombre: "Enimaux", equipo: "Gir", saga: "Chrono Stones", posicion: "Portero", elemento: "Fuego", foto: "enimaux.webp", logoEquipo: "logo_gir.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "PR.webp", logoElemento: "Fuego.webp" },
{ nombre: "Darehn", equipo: "Gir", saga: "Chrono Stones", posicion: "Defensa", elemento: "Aire", foto: "darehn.webp", logoEquipo: "logo_gir.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp" },
{ nombre: "Mabhi", equipo: "Gir", saga: "Chrono Stones", posicion: "Mediocampista", elemento: "Fuego", foto: "mabhi.webp", logoEquipo: "logo_gir.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "MD.webp", logoElemento: "Fuego.webp" },
{ nombre: "Nahrje", equipo: "Gir", saga: "Chrono Stones", posicion: "Mediocampista", elemento: "Fuego", foto: "nahrje.webp", logoEquipo: "logo_gir.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "MD.webp", logoElemento: "Fuego.webp" },
{ nombre: "Veneth", equipo: "Gir", saga: "Chrono Stones", posicion: "Delantero", elemento: "Montaña", foto: "veneth.webp", logoEquipo: "logo_gir.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "DL.webp", logoElemento: "Montana.webp" },
{ nombre: "Chitoh", equipo: "Gar", saga: "Chrono Stones", posicion: "Portero", elemento: "Bosque", foto: "chitoh.webp", logoEquipo: "logo_gar.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "PR.webp", logoElemento: "Bosque.webp" },
{ nombre: "Kazach", equipo: "Gar", saga: "Chrono Stones", posicion: "Defensa", elemento: "Montaña", foto: "kazach.webp", logoEquipo: "logo_gar.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "DF.webp", logoElemento: "Montana.webp" },
{ nombre: "Fumh", equipo: "Gar", saga: "Chrono Stones", posicion: "Defensa", elemento: "Aire", foto: "fumh.webp", logoEquipo: "logo_gar.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp" },
{ nombre: "Gumille", equipo: "Gar", saga: "Chrono Stones", posicion: "Defensa", elemento: "Fuego", foto: "gumille.webp", logoEquipo: "logo_gar.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "DF.webp", logoElemento: "Fuego.webp" },
{ nombre: "Yurkeh", equipo: "Gar", saga: "Chrono Stones", posicion: "Mediocampista", elemento: "Bosque", foto: "yurkeh.webp", logoEquipo: "logo_gar.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp" },
{ nombre: "Rokah", equipo: "Gar", saga: "Chrono Stones", posicion: "Mediocampista", elemento: "Bosque", foto: "rokah.webp", logoEquipo: "logo_gar.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp" },
{ nombre: "Pinoh", equipo: "Gar", saga: "Chrono Stones", posicion: "Mediocampista", elemento: "Fuego", foto: "pinoh.webp", logoEquipo: "logo_gar.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "MD.webp", logoElemento: "Fuego.webp" },
{ nombre: "Tahk", equipo: "Gar", saga: "Chrono Stones", posicion: "Mediocampista", elemento: "Montaña", foto: "tahk.webp", logoEquipo: "logo_gar.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "MD.webp", logoElemento: "Montana.webp" },
{ nombre: "Dekih", equipo: "Gar", saga: "Chrono Stones", posicion: "Delantero", elemento: "Bosque", foto: "dekih.webp", logoEquipo: "logo_gar.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "DL.webp", logoElemento: "Bosque.webp" },
{ nombre: "Yuh", equipo: "Gar", saga: "Chrono Stones", posicion: "Delantero", elemento: "Aire", foto: "yuh.webp", logoEquipo: "logo_gar.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "DL.webp", logoElemento: "Aire.webp" },
{ nombre: "Bhabass", equipo: "Gar", saga: "Chrono Stones", posicion: "Portero", elemento: "Montaña", foto: "bhabass.webp", logoEquipo: "logo_gar.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "PR.webp", logoElemento: "Montana.webp" },
{ nombre: "Sheenai", equipo: "Gar", saga: "Chrono Stones", posicion: "Defensa", elemento: "Fuego", foto: "sheenai.webp", logoEquipo: "logo_gar.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "DF.webp", logoElemento: "Fuego.webp" },
{ nombre: "Tessell", equipo: "Gar", saga: "Chrono Stones", posicion: "Mediocampista", elemento: "Montaña", foto: "tessell.webp", logoEquipo: "logo_gar.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "MD.webp", logoElemento: "Montana.webp" },
{ nombre: "Chikka", equipo: "Gar", saga: "Chrono Stones", posicion: "Mediocampista", elemento: "Bosque", foto: "chikka.webp", logoEquipo: "logo_gar.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp" },
{ nombre: "Mahrsa", equipo: "Gar", saga: "Chrono Stones", posicion: "Delantero", elemento: "Aire", foto: "mahrsa.webp", logoEquipo: "logo_gar.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "DL.webp", logoElemento: "Aire.webp" },
{ nombre: "Hippos Kohlt", equipo: "Ragnah", saga: "Chrono Stones", posicion: "Portero", elemento: "Fuego", foto: "kohlt.webp", logoEquipo: "logo_ragnah.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "PR.webp", logoElemento: "Fuego.webp" },
{ nombre: "Anas Eidah", equipo: "Ragnah", saga: "Chrono Stones", posicion: "Defensa", elemento: "Montaña", foto: "eidah.webp", logoEquipo: "logo_ragnah.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "DF.webp", logoElemento: "Montana.webp" },
{ nombre: "Djung Hamstah", equipo: "Ragnah", saga: "Chrono Stones", posicion: "Defensa", elemento: "Aire", foto: "hamstah.webp", logoEquipo: "logo_ragnah.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp" },
{ nombre: "Ewa Mouton", equipo: "Ragnah", saga: "Chrono Stones", posicion: "Defensa", elemento: "Aire", foto: "mouton.webp", logoEquipo: "logo_ragnah.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp" },
{ nombre: "Sus Swihn", equipo: "Ragnah", saga: "Chrono Stones", posicion: "Mediocampista", elemento: "Bosque", foto: "swihn.webp", logoEquipo: "logo_ragnah.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp" },
{ nombre: "Katya Felis", equipo: "Ragnah", saga: "Chrono Stones", posicion: "Mediocampista", elemento: "Fuego", foto: "felis.webp", logoEquipo: "logo_ragnah.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "MD.webp", logoElemento: "Fuego.webp" },
{ nombre: "Macah Psitta", equipo: "Ragnah", saga: "Chrono Stones", posicion: "Mediocampista", elemento: "Bosque", foto: "psitta.webp", logoEquipo: "logo_ragnah.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp" },
{ nombre: "Simeon Ayp", equipo: "Ragnah", saga: "Chrono Stones", posicion: "Delantero", elemento: "Montaña", foto: "simeon.webp", logoEquipo: "logo_ragnah.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "DL.webp", logoElemento: "Montana.webp" },
{ nombre: "Kyon Canis", equipo: "Ragnah", saga: "Chrono Stones", posicion: "Delantero", elemento: "Montaña", foto: "canis.webp", logoEquipo: "logo_ragnah.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "DL.webp", logoElemento: "Montana.webp" },
{ nombre: "Siid Sinapis", equipo: "Ragnah", saga: "Chrono Stones", posicion: "Portero", elemento: "Aire", foto: "sinapis.webp", logoEquipo: "logo_ragnah.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "PR.webp", logoElemento: "Aire.webp" },
{ nombre: "Pelta Chincha", equipo: "Ragnah", saga: "Chrono Stones", posicion: "Defensa", elemento: "Montaña", foto: "chincha.webp", logoEquipo: "logo_ragnah.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "DF.webp", logoElemento: "Montana.webp" },
{ nombre: "Folie Vora", equipo: "Ragnah", saga: "Chrono Stones", posicion: "Mediocampista", elemento: "Fuego", foto: "vora.webp", logoEquipo: "logo_ragnah.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "MD.webp", logoElemento: "Fuego.webp" },
{ nombre: "Lieva Snoshu", equipo: "Ragnah", saga: "Chrono Stones", posicion: "Mediocampista", elemento: "Aire", foto: "snoshu.webp", logoEquipo: "logo_ragnah.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp" },
{ nombre: "Russo Rosmarus", equipo: "Ragnah", saga: "Chrono Stones", posicion: "Delantero", elemento: "Montaña", foto: "rosmarus.webp", logoEquipo: "logo_ragnah.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "DL.webp", logoElemento: "Montana.webp" },
{ nombre: "Leo Canthrup", equipo: "Aullido Lunar", saga: "Chrono Stones", posicion: "Portero", elemento: "Fuego", foto: "canthrup.webp", logoEquipo: "logo_aullido_lunar.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "PR.webp", logoElemento: "Fuego.webp" },
{ nombre: "Gerald Fuss", equipo: "Aullido Lunar", saga: "Chrono Stones", posicion: "Defensa", elemento: "Aire", foto: "fuss.webp", logoEquipo: "logo_aullido_lunar.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp" },
{ nombre: "Kym Errer", equipo: "Aullido Lunar", saga: "Chrono Stones", posicion: "Defensa", elemento: "Aire", foto: "errer.webp", logoEquipo: "logo_aullido_lunar.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "DF.webp", logoElemento: "Aire.webp" },
{ nombre: "Hunter O'Mann", equipo: "Aullido Lunar", saga: "Chrono Stones", posicion: "Mediocampista", elemento: "Bosque", foto: "omann.webp", logoEquipo: "logo_aullido_lunar.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp" },
{ nombre: "Mona Selene", equipo: "Aullido Lunar", saga: "Chrono Stones", posicion: "Mediocampista", elemento: "Fuego", foto: "selene.webp", logoEquipo: "logo_aullido_lunar.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "MD.webp", logoElemento: "Fuego.webp" },
{ nombre: "Lou Garrou", equipo: "Aullido Lunar", saga: "Chrono Stones", posicion: "Mediocampista", elemento: "Montaña", foto: "garrou.webp", logoEquipo: "logo_aullido_lunar.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "MD.webp", logoElemento: "Montana.webp" },
{ nombre: "Al Woo", equipo: "Aullido Lunar", saga: "Chrono Stones", posicion: "Mediocampista", elemento: "Aire", foto: "woo.webp", logoEquipo: "logo_aullido_lunar.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp" },
{ nombre: "Sylvester Bullet", equipo: "Aullido Lunar", saga: "Chrono Stones", posicion: "Mediocampista", elemento: "Bosque", foto: "bullet.webp", logoEquipo: "logo_aullido_lunar.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp" },
{ nombre: "Terri Ann Thrope", equipo: "Aullido Lunar", saga: "Chrono Stones", posicion: "Delantero", elemento: "Aire", foto: "thrope.webp", logoEquipo: "logo_aullido_lunar.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "DL.webp", logoElemento: "Aire.webp" },
{ nombre: "Wolfram Vulpeen", equipo: "Aullido Lunar", saga: "Chrono Stones", posicion: "Delantero", elemento: "Fuego", foto: "vulpeen.webp", logoEquipo: "logo_aullido_lunar.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "DL.webp", logoElemento: "Fuego.webp" },
{ nombre: "Luke Kayon", equipo: "Aullido Lunar", saga: "Chrono Stones", posicion: "Delantero", elemento: "Montaña", foto: "kayon.webp", logoEquipo: "logo_aullido_lunar.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "DL.webp", logoElemento: "Montana.webp" },
{ nombre: "Vince Sizor", equipo: "Nosfanáticos", saga: "Chrono Stones", posicion: "Portero", elemento: "Bosque", foto: "sizor.webp", logoEquipo: "logo_nosfanaticos.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "PR.webp", logoElemento: "Bosque.webp" },
{ nombre: "Ron Innwater", equipo: "Nosfanáticos", saga: "Chrono Stones", posicion: "Defensa", elemento: "Montaña", foto: "innwater.webp", logoEquipo: "logo_nosfanaticos.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "DF.webp", logoElemento: "Montana.webp" },
{ nombre: "Holly Waters", equipo: "Nosfanáticos", saga: "Chrono Stones", posicion: "Defensa", elemento: "Fuego", foto: "waters.webp", logoEquipo: "logo_nosfanaticos.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "DF.webp", logoElemento: "Fuego.webp" },
{ nombre: "Turner Fogg", equipo: "Nosfanáticos", saga: "Chrono Stones", posicion: "Defensa", elemento: "Montaña", foto: "fogg.webp", logoEquipo: "logo_nosfanaticos.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "DF.webp", logoElemento: "Montana.webp" },
{ nombre: "Sid Viper", equipo: "Nosfanáticos", saga: "Chrono Stones", posicion: "Mediocampista", elemento: "Bosque", foto: "viper.webp", logoEquipo: "logo_nosfanaticos.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp" },
{ nombre: "Dave Walker", equipo: "Nosfanáticos", saga: "Chrono Stones", posicion: "Mediocampista", elemento: "Fuego", foto: "walker.webp", logoEquipo: "logo_nosfanaticos.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "MD.webp", logoElemento: "Fuego.webp" },
{ nombre: "Porphyria Filia", equipo: "Nosfanáticos", saga: "Chrono Stones", posicion: "Mediocampista", elemento: "Aire", foto: "filia.webp", logoEquipo: "logo_nosfanaticos.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp" },
{ nombre: "Hugh Mumford", equipo: "Nosfanáticos", saga: "Chrono Stones", posicion: "Mediocampista", elemento: "Montaña", foto: "mumford.webp", logoEquipo: "logo_nosfanaticos.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "MD.webp", logoElemento: "Montana.webp" },
{ nombre: "Desmodus Drakul", equipo: "Nosfanáticos", saga: "Chrono Stones", posicion: "Mediocampista", elemento: "Montaña", foto: "drakul.webp", logoEquipo: "logo_nosfanaticos.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "MD.webp", logoElemento: "Montana.webp" },
{ nombre: "Woodrow Stake", equipo: "Nosfanáticos", saga: "Chrono Stones", posicion: "Delantero", elemento: "Bosque", foto: "stake.webp", logoEquipo: "logo_nosfanaticos.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "DL.webp", logoElemento: "Bosque.webp" },
{ nombre: "Nora Flexion", equipo: "Nosfanáticos", saga: "Chrono Stones", posicion: "Delantero", elemento: "Bosque", foto: "flexion.webp", logoEquipo: "logo_nosfanaticos.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "DL.webp", logoElemento: "Bosque.webp" },
{ nombre: "Lotus", equipo: "Desesperdidos", saga: "Chrono Stones", posicion: "Portero", elemento: "Montaña", foto: "lotus.webp", logoEquipo: "logo_desesperdidos.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "PR.webp", logoElemento: "Montana.webp" },
{ nombre: "Magnol", equipo: "Desesperdidos", saga: "Chrono Stones", posicion: "Defensa", elemento: "Bosque", foto: "magnol.webp", logoEquipo: "logo_desesperdidos.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "DF.webp", logoElemento: "Bosque.webp" },
{ nombre: "Tulip", equipo: "Desesperdidos", saga: "Chrono Stones", posicion: "Defensa", elemento: "Montaña", foto: "tulip.webp", logoEquipo: "logo_desesperdidos.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "DF.webp", logoElemento: "Montana.webp" },
{ nombre: "Argyr", equipo: "Desesperdidos", saga: "Chrono Stones", posicion: "Mediocampista", elemento: "Fuego", foto: "argyr.webp", logoEquipo: "logo_desesperdidos.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "MD.webp", logoElemento: "Fuego.webp" },
{ nombre: "Laven", equipo: "Desesperdidos", saga: "Chrono Stones", posicion: "Mediocampista", elemento: "Bosque", foto: "laven.webp", logoEquipo: "logo_desesperdidos.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "MD.webp", logoElemento: "Bosque.webp" },
{ nombre: "Viol", equipo: "Desesperdidos", saga: "Chrono Stones", posicion: "Mediocampista", elemento: "Aire", foto: "viol.webp", logoEquipo: "logo_desesperdidos.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp" },
{ nombre: "Dandy", equipo: "Desesperdidos", saga: "Chrono Stones", posicion: "Mediocampista", elemento: "Fuego", foto: "dandy.webp", logoEquipo: "logo_desesperdidos.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "MD.webp", logoElemento: "Fuego.webp" },
{ nombre: "Chamomile", equipo: "Desesperdidos", saga: "Chrono Stones", posicion: "Mediocampista", elemento: "Montaña", foto: "chamomile.webp", logoEquipo: "logo_desesperdidos.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "MD.webp", logoElemento: "Montana.webp" },
{ nombre: "Orchid", equipo: "Desesperdidos", saga: "Chrono Stones", posicion: "Mediocampista", elemento: "Aire", foto: "orchid.webp", logoEquipo: "logo_desesperdidos.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "MD.webp", logoElemento: "Aire.webp" },
{ nombre: "Aster", equipo: "Desesperdidos", saga: "Chrono Stones", posicion: "Delantero", elemento: "Fuego", foto: "aster.webp", logoEquipo: "logo_desesperdidos.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "DL.webp", logoElemento: "Fuego.webp" },
{ nombre: "Gentian", equipo: "Desesperdidos", saga: "Chrono Stones", posicion: "Delantero", elemento: "Montaña", foto: "gentian.webp", logoEquipo: "logo_desesperdidos.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "DL.webp", logoElemento: "Montana.webp" },
{ nombre: "Flora", equipo: "Desesperdidos", saga: "Chrono Stones", posicion: "Delantero", elemento: "Aire", foto: "flora.webp", logoEquipo: "logo_desesperdidos.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "DL.webp", logoElemento: "Aire.webp" },
{ nombre: "Sterne", equipo: "Desesperdidos", saga: "Chrono Stones", posicion: "Delantero", elemento: "Bosque", foto: "sterne.webp", logoEquipo: "logo_desesperdidos.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "DL.webp", logoElemento: "Bosque.webp" },
// Raimon (Chrono Stones)
{ nombre: "Goldie Lemmon", equipo: "Raimon (CS)", saga: "Chrono Stones", posicion: "Defensa", elemento: "Fuego", foto: "goldie.webp", logoEquipo: "logo_raimon_cs.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "DF.webp", logoElemento: "Fuego.webp" },
{ nombre: "Sor", equipo: "Raimon (CS)", saga: "Chrono Stones", posicion: "Defensa", elemento: "Montaña", foto: "sor.webp", logoEquipo: "logo_raimon_cs.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "DF.webp", logoElemento: "Montana.webp" },
   { nombre: "Vladimir Blade", equipo: "Raimon (CS)", saga: "Chrono Stones", posicion: "Delantero", elemento: "Fuego", foto: "vladimir.webp", logoEquipo: "logo_raimon_cs.webp", logoSaga: "logo_chrono_stones.webp", logoPosicion: "DL.webp", logoElemento: "Fuego.webp" }






];
jugadores.forEach(j => {
    if (j.logoEquipo === "logo_polvo_diamantes.webp") j.logoEquipo = "logo_diamantes.webp";
    if (j.logoEquipo === "logo_tormenta_geminis.webp") j.logoEquipo = "logo_geminis.webp";
    if (j.logoEquipo === "logo_mary_times.webp") j.logoEquipo = "logo_marytimes.webp";
    
    if (j.equipo === "Mary Times") j.equipo = "Instituto Mary Times";
    if (j.equipo === "Fauxshore") j.equipo = "Instituto Fauxshore";
});


let jugadoresIntentados = [];
let listaDesordenadaPorDia = [];
let jugadorSecreto = null;
let diaSeleccionado = null;
let dificultadActual = "facil";

const NIVELES_FACIL = {
    1: "Jordan Greenway",
    2: "", // Reservado GO
    3: "", // Reservado Chrono Stones
    4: "Hector Helio",
    5: "Nathan Swift",
    6: "Kevin Dragonfly",
    7: "Claude Beacons",
    8: "", // Reservado GO
    9: "Byron Love",
    10: "Mark Evans",
    11: "", // Reservado Chrono Stones
    12: "Jack Wallside",
    13: "Caleb Stonewall",
    14: "Shawn Froste",
    15: "", // Reservado GO
    16: "Erik Eagle",
    17: "", // Reservado Chrono Stones
    18: "Xavier Foster",
    19: "Hurley Kane",
    20: "David Samford",
    21: "", // Reservado GO
    22: "Gazelle",
    23: "Axel Blaze",
    24: "", // Reservado Chrono Stones
    25: "Joseph King",
    26: "Paolo Bianchi",
    27: "", // Reservado GO
    28: "Jude Sharp",
    29: "", // Reservado Chrono Stones
    30: "Austin Hobbes"
};

const NIVELES_MEDIO = {
    1: "Darren LaChance",
    2: "", // Reservado GO
    3: "", // Reservado Chrono Stones
    4: "Bobby Shearer",
    5: "Scott Banyan",
    6: "Victoria Vanguard",
    7: "Archer Hawkins",
    8: "", // Reservado GO
    9: "Dave Quagmire",
    10: "Teres Tolue",
    11: "", // Reservado Chrono Stones
    12: "Edgar Valtinas",
    13: "Mark Krueger",
    14: "Dylan Keats",
    15: "", // Reservado GO
    16: "Mac Robingo",
    17: "", // Reservado Chrono Stones
    18: "Gigi Blasi",
    19: "Thor Stoutberg",
    20: "Tod Ironside",
    21: "", // Reservado GO
    22: "Maxwell Carson",
    23: "Sam Kincaid",
    24: "", // Reservado Chrono Stones
    25: "Thomas Feldt",
    26: "Malcolm Night",
    27: "", // Reservado GO
    28: "Suzette Hartland",
    29: "", // Reservado Chrono Stones
    30: "Changsu Choi"
};

let JUGADORES_POR_NIVEL = NIVELES_FACIL;
let diasCompletados = JSON.parse(localStorage.getItem("caravanaDiasCompletados")) || [];
let historialPorDia = JSON.parse(localStorage.getItem("caravanaHistorialDias")) || {};

let paginaNiveles = 0;
const NIVELES_POR_PAGINA = 5;
const TOTAL_NIVELES = 30;

function inicializarCalendarioDias() {
    const grid = document.getElementById("grid-dias-calendario");
    if (!grid) return;
    grid.innerHTML = "";

    grid.style.display = "flex";
    grid.style.alignItems = "center";
    grid.style.justifyContent = "center";
    grid.style.gap = "8px";
    grid.style.flexWrap = "nowrap";

    const totalPaginas = Math.ceil(TOTAL_NIVELES / NIVELES_POR_PAGINA);
    if (paginaNiveles < 0) paginaNiveles = 0;
    if (paginaNiveles >= totalPaginas) paginaNiveles = totalPaginas - 1;

    const btnPrev = document.createElement("button");
    btnPrev.className = "btn-dia";
    btnPrev.innerHTML = "◀";
    btnPrev.style.minWidth = "38px";
    btnPrev.style.padding = "8px 10px";
    btnPrev.style.fontWeight = "bold";
    btnPrev.disabled = (paginaNiveles === 0);
    if (btnPrev.disabled) {
        btnPrev.style.opacity = "0.35";
        btnPrev.style.cursor = "not-allowed";
    }
    btnPrev.addEventListener("click", () => {
        if (paginaNiveles > 0) {
            paginaNiveles--;
            inicializarCalendarioDias();
        }
    });
    grid.appendChild(btnPrev);

    const inicio = paginaNiveles * NIVELES_POR_PAGINA + 1;
    const fin = Math.min(inicio + NIVELES_POR_PAGINA - 1, TOTAL_NIVELES);

    for (let i = inicio; i <= fin; i++) {
        const nombreAsignado = (JUGADORES_POR_NIVEL[i] || "").trim();
        const jugadorExiste = nombreAsignado && jugadores.some(j => coincideConAlias(j.nombre, nombreAsignado));
        const btn = document.createElement("button");
        btn.className = "btn-dia";
        btn.id = `btn-dia-${i}`;

        if (!jugadorExiste) {
            btn.innerText = `🔒 Nivel ${i}`;
            btn.disabled = true;
            btn.style.opacity = "0.45";
            btn.style.cursor = "not-allowed";
            btn.title = "Próximamente (Inazuma Eleven GO / Chrono Stones / Galaxy)";
        } else {
            btn.innerText = `Nivel ${i}`;
            if (diasCompletados.includes(i)) btn.classList.add("completado");
            if (typeof diaSeleccionado !== "undefined" && diaSeleccionado === i) {
                btn.classList.add("activo");
            }
            btn.addEventListener("click", () => {
                seleccionarDiaJuego(i);
            });
        }
        grid.appendChild(btn);
    }

    const btnNext = document.createElement("button");
    btnNext.className = "btn-dia";
    btnNext.innerHTML = "▶";
    btnNext.style.minWidth = "38px";
    btnNext.style.padding = "8px 10px";
    btnNext.style.fontWeight = "bold";
    btnNext.disabled = (paginaNiveles >= totalPaginas - 1);
    if (btnNext.disabled) {
        btnNext.style.opacity = "0.35";
        btnNext.style.cursor = "not-allowed";
    }
    btnNext.addEventListener("click", () => {
        if (paginaNiveles < totalPaginas - 1) {
            paginaNiveles++;
            inicializarCalendarioDias();
        }
    });
    grid.appendChild(btnNext);
}

function seleccionarDiaJuego(dia) {
    const nombreAsignado = (JUGADORES_POR_NIVEL[dia] || "").trim();
    const encontrado = jugadores.find(j => coincideConAlias(j.nombre, nombreAsignado));
    if (!encontrado) return;

    diaSeleccionado = dia;
    jugadorSecreto = encontrado;
    jugadoresIntentados = [];
    document.getElementById("lista-intentos").innerHTML = "";

    document.querySelectorAll(".btn-dia").forEach(b => b.classList.remove("activo"));
    const btnActivo = document.getElementById(`btn-dia-${dia}`);
    if (btnActivo) btnActivo.classList.add("activo");

    if (diasCompletados.includes(dia)) {
        document.getElementById("alerta-victoria").style.display = "block";
        document.getElementById("contenedor-buscador-juego").style.display = "none";
        document.getElementById("instrucciones-juego").innerText = `✅ Nivel ${dia} completado. El jugador era ${jugadorSecreto.nombre}.`;
        if (typeof registrarJugadorAdivinado === "function") registrarJugadorAdivinado(jugadorSecreto.nombre);

        const nombresGuardados = historialPorDia[dia] || [];
        nombresGuardados.forEach(nombre => {
            const jEncontrado = jugadores.find(j => j.nombre === nombre);
            if (jEncontrado) dibujarFilaIntento(jEncontrado);
        });
        return;
    }

    if (document.getElementById("buscador")) document.getElementById("buscador").disabled = false;
    document.getElementById("alerta-victoria").style.display = "none";
    document.getElementById("contenedor-buscador-juego").style.display = "block";
    document.getElementById("instrucciones-juego").innerText = `⚽ Nivel ${dia} activado. ¡Intenta adivinarlo!`;
}


window.onload = function() {
    inicializarCalendarioDias();
};


const buscador = document.getElementById("buscador");
const sugerenciasDiv = document.getElementById("sugerencias");
const listaIntentos = document.getElementById("lista-intentos");

if (buscador) {
    buscador.addEventListener("input", () => {
        const texto = buscador.value.toLowerCase();
        sugerenciasDiv.innerHTML = "";
        if (!texto) return;

          const filtrados = jugadores.filter(j => (typeof coincideConAlias === "function" ? coincideConAlias(j.nombre, texto) : j.nombre.toLowerCase().includes(texto)) && !jugadoresIntentados.includes(j.nombre));
        
        filtrados.forEach(j => {
            const div = document.createElement("div");
            div.className = "sugerencia-item";
            const imgHtml = j.foto ? `<div style="width:25px; height:25px; border-radius:4px; overflow:hidden; display:inline-block; vertical-align:middle; margin-right:8px;"><img src="${j.foto}" style="width:100%; height:100%; object-fit:cover; object-position:center;"></div>` : '';
            div.innerHTML = `${imgHtml}${j.nombre}`;
            div.addEventListener("click", () => {
                comprobarJugador(j);
                buscador.value = "";
                sugerenciasDiv.innerHTML = "";
            });
            sugerenciasDiv.appendChild(div);
        });
    });
}

function comprobarJugador(jugador) {
    dibujarFilaIntento(jugador);

    if (!jugadoresIntentados.includes(jugador.nombre)) {
        jugadoresIntentados.push(jugador.nombre);
    }

    if (jugador.nombre === jugadorSecreto.nombre) {
        document.getElementById("alerta-victoria").style.display = "block";
               if (typeof registrarJugadorAdivinado === "function") registrarJugadorAdivinado(jugadorSecreto.nombre);
        const btnGanado = document.getElementById(`btn-dia-${diaSeleccionado}`);
        if (btnGanado) btnGanado.classList.add("completado");
        const cajaInput = document.getElementById("buscador");
        if (cajaInput) cajaInput.disabled = true;

                const claveDias = dificultadActual === "medio" ? "caravanaDiasCompletados_medio" : "caravanaDiasCompletados";
        const claveHist = dificultadActual === "medio" ? "caravanaHistorialDias_medio" : "caravanaHistorialDias";

               if (!diasCompletados.includes(diaSeleccionado)) {
            diasCompletados.push(diaSeleccionado);
            localStorage.setItem(claveDias, JSON.stringify(diasCompletados));
            
                         // Sumar monedas de forma protegida al completar nivel nuevo
                    const premio = dificultadActual === "medio" ? 100 : 50;
                    const saldoActual = parseInt(localStorage.getItem("caravana_monedas") || "0", 10);
                    const nuevoSaldo = saldoActual + premio;
                    localStorage.setItem("caravana_monedas", String(nuevoSaldo));
                    const elBtn = document.getElementById("saldo-tienda-btn");
                    const elMod = document.getElementById("saldo-tienda-modal");
                    if (elBtn) elBtn.innerText = nuevoSaldo;
                    if (elMod) elMod.innerText = nuevoSaldo;
                           if (typeof window.guardarProgresoNube === "function") {
            window.guardarProgresoNube();
        }
    }

      historialPorDia[diaSeleccionado] = [...jugadoresIntentados];
        localStorage.setItem(claveHist, JSON.stringify(historialPorDia));
    }
}


function dibujarFilaIntento(jugador) {


    const fila = document.createElement("tr");
    
    // Celda de Jugador
    const tdJugador = document.createElement("td");
     const imgHtml = jugador.foto ? '<div style="width:105px; height:105px; border-radius:10px; overflow:hidden; margin:0 auto;"><img src="' + jugador.foto + '" style="width:100%; height:100%; object-fit:cover; object-position:top;"></div>' : '';
    tdJugador.innerHTML = imgHtml;
    tdJugador.title = jugador.nombre;
    tdJugador.className = (jugador.nombre === jugadorSecreto.nombre) ? "verde" : "rojo";
    fila.appendChild(tdJugador);

    // Función para celdas normales
    function crearCelda(valorIntento, valorSecreto, innerContent) {
      const td = document.createElement("td");
      td.innerHTML = innerContent || valorIntento;
      td.className = (valorIntento === valorSecreto) ? "verde" : "rojo";
      return td;
    }

    // Celda Equipo con Logo Dinámico
    const logoHtml = jugador.logoEquipo ? '<div style="width:72px; height:72px; margin:0 auto 4px auto; display:flex; align-items:center; justify-content:center;"><img src="' + jugador.logoEquipo + '" style="width:100%; height:100%; object-fit:contain;"></div>' : '';
    const contenidoEquipo = logoHtml + '<div>' + jugador.equipo + '</div>';

    fila.appendChild(crearCelda(jugador.equipo, jugadorSecreto.equipo, contenidoEquipo));

    // Celda Posicion con Logo Dinamico
    const logoPosHtml = jugador.logoPosicion ? '<div style="width:75px; height:75px; margin:0 auto; display:flex; align-items:center; justify-content:center;"><img src="' + jugador.logoPosicion + '" style="width:100%; height:100%; object-fit:contain;"></div>' : jugador.posicion;
    fila.appendChild(crearCelda(jugador.posicion, jugadorSecreto.posicion, logoPosHtml));

    // Celda Elemento con Logo Dinamico
    const logoElemHtml = jugador.logoElemento ? '<div style="width:75px; height:75px; margin:0 auto; display:flex; align-items:center; justify-content:center;"><img src="' + jugador.logoElemento + '" style="width:100%; height:100%; object-fit:contain;"></div>' : jugador.elemento;
    fila.appendChild(crearCelda(jugador.elemento, jugadorSecreto.elemento, logoElemHtml));

    // Celda Saga / Temporada (Por defecto Inazuma Eleven 1)
    const sagaJugador = jugador.saga || "IE1";
    const sagaSecreta = jugadorSecreto.saga || "IE1";
    const logoSagaArchivo = jugador.logoSaga || "aaaa.webp";
    const logoSagaHtml = '<div style="width:155px; height:78px; margin:0 auto; display:flex; align-items:center; justify-content:center;"><img src="' + logoSagaArchivo + '" style="width:100%; height:100%; object-fit:contain;"></div>';
   fila.appendChild(crearCelda(sagaJugador, sagaSecreta, logoSagaHtml));


    listaIntentos.insertBefore(fila, listaIntentos.firstChild);

      
window.cambiarDificultad = function(nivel) {
    document.getElementById("btn-facil").classList.remove("activo");
    document.getElementById("btn-medio").classList.remove("activo");
    document.getElementById("btn-imposible").classList.remove("activo");
    document.getElementById("aviso-modo-bloqueado").style.display = "none";

    if (nivel === "facil" || nivel === "medio") {
        dificultadActual = nivel;
        diaSeleccionado = null;
        paginaNiveles = 0;

        if (nivel === "medio") {
            JUGADORES_POR_NIVEL = NIVELES_MEDIO;
            diasCompletados = JSON.parse(localStorage.getItem("caravanaDiasCompletados_medio")) || [];
            historialPorDia = JSON.parse(localStorage.getItem("caravanaHistorialDias_medio")) || {};
        } else {
            JUGADORES_POR_NIVEL = NIVELES_FACIL;
            diasCompletados = JSON.parse(localStorage.getItem("caravanaDiasCompletados")) || [];
            historialPorDia = JSON.parse(localStorage.getItem("caravanaHistorialDias")) || {};
        }

        document.getElementById(`btn-${nivel}`).classList.add("activo");
        document.getElementById("panel-secciones-dias").style.display = "block";
        document.getElementById("contenedor-buscador-juego").style.display = "none";
        document.getElementById("alerta-victoria").style.display = "none";
        document.getElementById("lista-intentos").innerHTML = "";
        document.getElementById("instrucciones-juego").style.display = "block";
        document.getElementById("instrucciones-juego").innerText = "Selecciona un nivel del panel superior para empezar a jugar.";
        inicializarCalendarioDias();
    } else {
        document.getElementById(`btn-${nivel}`).classList.add("activo");
        document.getElementById("panel-secciones-dias").style.display = "none";
        document.getElementById("contenedor-buscador-juego").style.display = "none";
        document.getElementById("alerta-victoria").style.display = "none";
        document.getElementById("aviso-modo-bloqueado").style.display = "block";
        document.getElementById("instrucciones-juego").innerText = "Modo seleccionado.";
    }
}



// Enlace para activar la barra de búsqueda de jugadores
document.addEventListener("DOMContentLoaded", () => {
    const inputBuscador = document.getElementById("buscador");
    const cajaSugerencias = document.getElementById("sugerencias");
    const inputEquipo = document.getElementById("buscador-equipo");
    const cajaEquipo = document.getElementById("sugerencias-equipo");

    if (inputBuscador && cajaSugerencias) {
        inputBuscador.addEventListener("input", () => {
            if (typeof jugadores === 'undefined') return;
            const txt = inputBuscador.value.toLowerCase();
            cajaSugerencias.innerHTML = "";
            if (!txt) return;
      const encontrados = jugadores.filter(j => (typeof coincideConAlias === "function" ? coincideConAlias(j.nombre, txt) : j.nombre.toLowerCase().includes(txt)) && (typeof jugadoresIntentados !== 'undefined' ? !jugadoresIntentados.includes(j.nombre) : true));

            
            encontrados.forEach(j => {
                const item = document.createElement("div");
                item.className = "sugerencia-item";
                                        const img = j.foto ? `<img src="${j.foto}" class="sugerencia-img" style="width:35px; height:35px; object-fit:cover; border-radius:4px; margin-right:10px; vertical-align:middle;">` : '';


                            item.innerHTML = `${img}<span>${j.nombre}</span>`;
            item.addEventListener("click", () => {

                    comprobarJugador(j);
                    inputBuscador.value = "";
                    cajaSugerencias.innerHTML = "";
                });
                cajaSugerencias.appendChild(item);
                      });
        });
           // Seleccionar el primer jugador automáticamente al pulsar Enter
    inputBuscador.addEventListener("keydown", function(e) {
      if (e.key === "Enter") {
        e.preventDefault();
        const primeraSugerencia = cajaSugerencias.querySelector("div");
               if (primeraSugerencia) {
          primeraSugerencia.click();
        }
      }
    });
      }
});
      }
// --- SISTEMA DE MÚSICA ALEATORIA (3 CANCIONES) Y EFECTOS DE SONIDO ---
const listaCancionesFondo = [
    "asproductionmusic-soft-piano-589448.mp3",
    "freesound_community-012453_atmospheric-piano-amp-violin-music-01-58431.mp3",
    "craciousey-firestick-vinyl-456740.mp3"
];

let indiceCancionActual = Math.floor(Math.random() * listaCancionesFondo.length);
const musicaFondo = new Audio(listaCancionesFondo[indiceCancionActual]);
musicaFondo.loop = false;
musicaFondo.volume = 0.3;

// Cuando termina una canción, elige automáticamente otra distinta al azar
musicaFondo.addEventListener("ended", () => {
    if (!musicaActivada) return;
    let nuevoIndice;
    do {
        nuevoIndice = Math.floor(Math.random() * listaCancionesFondo.length);
    } while (nuevoIndice === indiceCancionActual && listaCancionesFondo.length > 1);

    indiceCancionActual = nuevoIndice;
    musicaFondo.src = listaCancionesFondo[indiceCancionActual];
    musicaFondo.play().catch(() => {});
});

const sonidoVictoria = new Audio("universfield-video-game-bonus-323603.mp3");
const sonidoSalir = new Audio("freesound_gamestudio-click-2-384920.mp3");
const sonidoPulsar = new Audio("u_2fbuaev0zn-select-sound-121244.mp3");

let musicaActivada = true;
let musicaIniciada = false;
let efectosActivados = true;

function reproducirEfecto(audioObj) {
    if (!efectosActivados || !audioObj) return;
    audioObj.currentTime = 0;
    audioObj.play().catch(() => {});
}

// Arranca la música automáticamente al tocar cualquier parte de la web
document.addEventListener("click", (e) => {
    if (!musicaIniciada && musicaActivada) {
        musicaFondo.play().then(() => {
            musicaIniciada = true;
        }).catch(() => {});
    }

    const boton = e.target.closest("button, .btn-modo, .btn-dif, .btn-dia, .sugerencia-item");
    if (!boton) return;

    const texto = (boton.innerText || "").toLowerCase();
    const esSalir = boton.classList.contains("btn-volver") ||
                    boton.classList.contains("btn-salir-audio") ||
                    texto.includes("volver") ||
                    texto.includes("cerrar");

    if (esSalir) {
        reproducirEfecto(sonidoSalir);
    } else {
        reproducirEfecto(sonidoPulsar);
    }
});

// Controles dentro de Ajustes
function alternarMusicaFondo() {
    const btn = document.getElementById("btn-musica-ajustes");
    if (musicaFondo.paused) {
        musicaActivada = true;
        musicaFondo.play();
        musicaIniciada = true;
        if (btn) btn.innerText = "🔊 Música: Activada";
    } else {
        musicaActivada = false;
        musicaFondo.pause();
        if (btn) btn.innerText = "🔇 Música: Silenciada";
    }
}

function cambiarVolumenMusica(valor) {
    musicaFondo.volume = parseFloat(valor);
}

function alternarEfectosSonido() {
    efectosActivados = !efectosActivados;
    const btn = document.getElementById("btn-efectos-ajustes");
    if (btn) {
        btn.innerText = efectosActivados
            ? "🔔 Efectos de sonido: Activados"
            : "🔕 Efectos de sonido: Desactivados";
    }
}


// Dispara el sonido de victoria UNA SOLA VEZ al ganar (y corta el de clic)
let victoriaYaSonada = false;

const observadorVictoria = new MutationObserver(() => {
    const alertaJug = document.getElementById("alerta-victoria");
    const alertaTec = document.getElementById("alerta-victoria-tecnica");
    const hayVictoriaVisible =
        (alertaJug && alertaJug.style.display === "block") ||
        (alertaTec && alertaTec.style.display === "block");

    if (hayVictoriaVisible && !victoriaYaSonada) {
        victoriaYaSonada = true;
        sonidoPulsar.pause();
        sonidoPulsar.currentTime = 0;
        reproducirEfecto(sonidoVictoria);
    } else if (!hayVictoriaVisible) {
        victoriaYaSonada = false;
    }
});
observadorVictoria.observe(document.body, { attributes: true, subtree: true, attributeFilter: ["style"] });


function entrarAlJuego() {
    const pantalla = document.getElementById("pantalla-bienvenida");
    if (!pantalla) return;

   
     if (typeof musicaActivada !== "undefined" && musicaActivada && !musicaIniciada && typeof listaCancionesFondo !== "undefined") {
        indiceCancionActual = Math.floor(Math.random() * listaCancionesFondo.length);
        musicaFondo.src = listaCancionesFondo[indiceCancionActual];
        musicaFondo.load();
        musicaFondo.play().then(() => {
            musicaIniciada = true;
        }).catch(() => {});
    }

    pantalla.style.opacity = "0";
    setTimeout(() => {
        pantalla.style.display = "none";
    }, 400);
}

