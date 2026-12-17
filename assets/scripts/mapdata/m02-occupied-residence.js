app.mapData = {
	name: 'm02-occupied-residence',
	tilePath: 'maps/m_chateau/{z}/{x}/{y}.png',
	minZoom: 1,
	maxZoom: 4,
	neutralZoom: 4,
	defaultZoom: 2,
	dimensions: [3408, 3408],
	// Extra bounds to the north.
	// At zoom 1 the whole bounds fit on screen and Leaflet locks the view to their midpoint,
	// so the max y is twice the desired zoom-1 center y (3108); x stays centered on the map.
	bounds: [[0, 0], [3108 * 2, 3408]],
	//focus: [100, 100]
};

app.mapData.markers = [
	makeMarker('letter', 1, 2025, 1682),
	makeMarker('letter', 2, 2188, 1666),
	makeMarker('letter', 3, 1984, 1756),
	makeMarker('letter', 4, 2204, 2081),
	makeMarker('document', 1.1, 2028, 1694),
	makeMarker('document', 1.2, 2118, 1262),
	makeMarker('document', 1.3, 1516, 1636),
	makeMarker('document', 1.4, 1295, 2029),
	makeMarker('document', 2, 2018, 1594),
	makeMarker('document', 3, 2073, 1639),
	makeMarker('document', 4.1, 1711, 2332),
	makeMarker('document', 4.2, 2306, 1240),
	makeMarker('document', 4.3, 1903, 1693),
	makeMarker('document', 5.1, 1682, 2372),
	makeMarker('document', 5.2, 2038, 1637),
	makeMarker('document', 6, 2069, 1615),
	makeMarker('hidden-item', 1, 2182, 1650),
	makeMarker('hidden-item', 2, 1995, 1752),
	makeMarker('hidden-item', 3, 2206, 2068),
	makeMarker('stone-eagle', 1, 1898, 823),
	makeMarker('stone-eagle', 2, 1702, 1390),
	makeMarker('stone-eagle', 3, 2202, 2155),
	makeMarker('workbench', 1, 2017, 1793),
	makeMarker('workbench', 2, 2326, 1231),
	makeMarker('workbench', 3, 1708, 2341),
	
	makeMarker('primary', 1.1, 2032,1638),
	makeMarker('primary', 1.2, 2005, 1623),
	makeMarker('primary', 2.1, 2046, 1621),
	makeMarker('primary', 2.2, 2065, 1627),
	makeMarker('primary', 3, 2571,2253),
	makeMarker('kill-list', 1, 2050, 1930),
	
	makeMarker('intel', 1, 1968, 1173),
	makeMarker('intel', 2, 1633, 1619),
	makeMarker('intel', 3, 1210, 1939),
	makeMarker('intel', 4, 1830, 2427),
	makeMarker('intel', 5, 1983, 815),
	makeMarker('intel', 6, 1996, 1876),
	
	makeMarker('phonograph', 0, 918, 1913),
	makeMarker('generator', 0, 967, 1956),
	makeMarker('generator', 0, 2106, 1278),
	makeMarker('speaker', 0, 2182, 1914),
	makeMarker('speaker', 0, 2073, 1277),
	makeMarker('speaker', 0, 1703, 1690),
	makeMarker('speaker', 0, 2199, 1785),
	makeMarker('speaker', 0, 1435, 1579),
	makeMarker('alarm', 0, 2081, 1301),
	makeMarker('alarm', 0, 2110, 1811),
	makeMarker('alarm', 0, 1490, 1531),
	
	makeMarker('invasion', 0, 930, 1923),
	makeMarker('invasion', 0, 1692, 2368),
	makeMarker('invasion', 0, 2184, 1854),
	makeMarker('invasion', 0, 1902, 850),
	
	makeMarker('emplacement', 0, 1308, 1931),
	makeMarker('emplacement', 0, 1289, 1989),
	makeMarker('emplacement', 0, 2434, 1787),
	makeMarker('emplacement', 0, 2073, 1264),
	makeMarker('emplacement', 0, 1543, 1541),
	makeMarker('emplacement', 0, 1441, 1533),
	
	makeMarker('body-box', 0, 962, 1946),
	makeMarker('body-box', 0, 1666, 2218),
	makeMarker('body-box', 0, 1661, 2386),
	makeMarker('body-box', 0, 2069, 2242),
	makeMarker('body-box', 0, 1970, 1303),
	makeMarker('body-box', 0, 2103, 1293),
	makeMarker('body-box', 0, 2280, 1226),
	makeMarker('body-box', 0, 1418, 1036),
	makeMarker('body-box', 0, 1408, 1110),
	makeMarker('body-box', 0, 1331, 1141),
	makeMarker('body-box', 0, 1970, 2185),
	makeMarker('body-box', 0, 2030, 1815), // basement
	makeMarker('body-box', 0, 1992, 1678), // ground floor
	makeMarker('body-box', 0, 2168, 1679), // ground floor
	makeMarker('body-box', 0, 2207, 1720), // ground floor
	makeMarker('body-box', 0, 2015, 1854), // ground floor
	makeMarker('body-box', 0, 2030, 1924), // ground floor
	makeMarker('body-box', 0, 1971, 1897), // ground floor
	makeMarker('body-box', 0, 2237, 1676), // first floor
	makeMarker('body-box', 0, 1969, 1712), // first floor
	makeMarker('body-box', 0, 1984, 1751), // first floor
	makeMarker('body-box', 0, 1608, 796),  // near long shot
	
	makeMarker('supply-crate', 'crowbar', 912, 1931),
	makeMarker('supply-crate', 'crowbar', 1689, 2253),
	makeMarker('supply-crate', 'crowbar', 1960, 2120),
	makeMarker('supply-crate', 'crowbar', 2113, 1257),
	makeMarker('supply-crate', 'crowbar', 1766, 1587),
	makeMarker('supply-crate', 'crowbar', 1182, 1499),
	makeMarker('supply-crate', 'padlock', 1979, 807),
	makeMarker('supply-crate', 'padlock', 1516, 1644),
	
	makeMarker('crowbar', 0, 1574, 2390),
	makeMarker('crowbar', 0, 2258, 1186),
	makeMarker('crowbar', 0, 1329, 1471),
	makeMarker('bolt-cutters', 0, 1683, 2368),
	makeMarker('satchel-charge', 0, 2339, 1962),
	makeMarker('satchel-charge', 0, 2116, 1256),
	
	makeMarker('key', 1, 1669, 2388),
	makeMarker('key', 2, 1688, 2377),
	makeMarker('key', 3, 2039, 1892),
	makeMarker('door', 1, 1697, 2369),
	makeMarker('door', 2, 1733, 2064),
	
	makeMarker('light-car', 0, 1678, 2231),
	makeMarker('light-car', 0, 1895, 1675),
	makeMarker('light-car', 0, 2152, 1812),
	makeMarker('motorbike', 0, 1604, 2253),
	makeMarker('motorbike', 0, 1602, 2260),
	makeMarker('motorbike', 0, 1620, 2295),
	makeMarker('motorbike', 0, 1616, 2303),
	makeMarker('motorbike', 0, 1991, 1279),
	makeMarker('motorbike', 0, 1874, 1749),
	makeMarker('motorbike', 0, 1731, 1620),
	makeMarker('motorbike', 0, 2096, 1802),
	makeMarker('truck', 0, 1612, 2377),
	makeMarker('truck', 0, 1861, 874),
	makeMarker('truck', 0, 2146, 1718),
	makeMarker('truck', 0, 1447, 1121),
	makeMarker('vip-car', 0, 2172, 1728),
];

app.mapData.longShots = [
	makeLongShot(1, [1601,795], [2738,2197]),
];
