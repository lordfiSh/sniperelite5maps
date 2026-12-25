// display modes:
// - type               Generator
// - type-id            Stone Eagle 1
// - label              Armory Key
// - label-type         Armory Key (Key)
// - label-type-id      Orders of the Day (Classified Document 1)
// - label-type-id-sub  Do X (Primary Objective 2.1)

function translateType(type) {
	return $.t(`marker.type.${type}`);
}

function translateLabel(namespace, type, id) {
	switch(typeof id) {
		case 'string':
			return translateType(type);
		
		case 'number':
			return $.t(`${namespace}:${type}.${Math.trunc(id)}.label`, {defaultValue: ""});
		
		default:
			console.error("Invalid id: " + id);
			return undefined;
	}
}

function translateDescription(namespace, type, id) {
	switch(typeof id) {
		case 'string':
			// String ids refer to the global descriptions table.
			// That way descriptions like "Can be opened with a crowbar."
			// don't have to be repeated.
			return $.t(`marker.description.${type}.${id}`, {defaultValue: ""});
		
		case 'number':
			// Id 2.1 will expand to 'ns:type.2.desc.1'.
			const base = Math.trunc(id);
			if(base !== id) {
				const sub = (id - base).toFixed(1).substring(2);
				return $.t(`${namespace}:${type}.${base}.desc.${sub}`, {defaultValue: ""});
			}
			return $.t(`${namespace}:${type}.${id}.desc`, {defaultValue: ""});
		
		default:
			console.error("Invalid id: " + id);
			return undefined;
	}
}

function getMainLabel(type, id, labelOverride) {
	switch(app.markerTypes[type]?.displayMode) {
		case 'type': return translateType(type);
		case 'type-id': return `${translateType(type)} ${id}`;
		
		case 'label':
		case 'label-type':
		case 'label-type-id':
		case 'label-type-id-sub':
			return labelOverride ?? translateLabel(app.mapData.name, type, id);
			
		default:
			console.error("Invalid display mode");
			return undefined;
	}
}

function getSubLabel(type, id) {
	switch(app.markerTypes[type]?.displayMode) {
		case 'type':
		case 'type-id':
		case 'label': return "";
		
		case 'label-type': return `${translateType(type)}`;
		case 'label-type-id':  return `${translateType(type)} ${typeof id === 'number' ? Math.trunc(id) : id}`;
		case 'label-type-id-sub': return `${translateType(type)} ${id}`;
		
		default:
			return undefined;
	}
}

const linkPattern = /@link\[(?<type>[\w-]+)\.(?<id>[\d.]+)(?:\|(?<display>[^\]]+))?]/g;
function getDescription(type, id, descOverride) {
	const desc = descOverride ?? translateDescription(app.mapData.name, type, id);
	return desc.replace(linkPattern, (match, type, id, display) => {
		const markers = app.mapData.markers.filter(marker => marker.type === type && `${marker.id}` === id);
		if(markers.length === 1) {
			const marker = markers[0];
			return `<a onclick="app.focusMarkerAt([${marker.position[0]}, ${marker.position[1]}]);">${display ?? getMainLabel(marker.type, marker.id)}</a>`;
		}
		else {
			console.warn(`Unresolved link to marker ${type}.${id}`);
			return display ?? "&lt;unresolved link&gt;";
		}
	});
}

function composePopupContent(mainLabel, subLabel, description, unverified) {
	const prefix = unverified ? `${$.t('marker.unverified')} ` : "";
	const label = subLabel ? `${mainLabel} <small>(${subLabel})</small>` : mainLabel;
	return `<h3>${prefix}${label}</h3>${description}`;
}

function composeSearchLabel(mainLabel, subLabel) {
	return subLabel ? `${subLabel}: ${mainLabel}` : mainLabel;
}

function makeMarker(type, id, y, x, unverified = false, labelOverride, descOverride) {
	const group = app.markerTypes[type]?.group ?? type;
	const position = [y ?? 0, x ?? 0];
	return {type, id, group, position, unverified, labelOverride, descOverride};
}

function makeZipline(id, start, end) {
	const [y1, x1] = start;
	const [y2, x2] = end;
	const startPosition = [y1 ?? 0, x1 ?? 0];
	const endPosition = [y2 ?? 0, x2 ?? 0];
	const startMarker = makeMarker('zipline-start', id, y1, x1);
	const endMarker = makeMarker('zipline-end', id, y2, x2);
	return {id, startPosition, endPosition, startMarker, endMarker};
}

function makeLongShot(id, shooter, target, image = `../images/longshots/${app.mapData.name}.webp`) {
	const [y1, x1] = shooter;
	const [y2, x2] = target;
	const shooterPosition = [y1 ?? 0, x1 ?? 0];
	const targetPosition = [y2 ?? 0, x2 ?? 0];
	const label = `${translateType('long-shot')} ${id}`;
	const shooterMarker = makeMarker('longshot-position', id, y1, x1, false, label);
	const targetMarker = makeMarker('longshot-target', id, y2, x2, false, label);
	// screenshot of the sightline, shown as a thumbnail in both popups
	shooterMarker.image = image;
	targetMarker.image = image;
	// cross-links, so the other end can be reached without panning the map (esp. on mobile)
	shooterMarker.jumpLink = {position: targetPosition, label: $.t('marker.go-to-longshot-target')};
	targetMarker.jumpLink = {position: shooterPosition, label: $.t('marker.go-to-longshot-position')};
	return {id, shooterPosition, targetPosition, shooterMarker, targetMarker};
}

function processMarker(marker) {
	const mainLabel = getMainLabel(marker.type, marker.id, marker.labelOverride);
	const subLabel = getSubLabel(marker.type, marker.id);
	let description = getDescription(marker.type, marker.id, marker.descOverride);
	if(marker.image) {
		description += `<a class="lightbox popup-thumbnail" href="${marker.image}" target="_blank" title="${$.t('marker.view-screenshot')}"><img src="${marker.image}" alt="${$.t('marker.view-screenshot')}"></a>`;
	}
	if(marker.jumpLink) {
		const [y, x] = marker.jumpLink.position;
		description += `<a class="popup-jump-link" onclick="app.focusMarkerAt([${y}, ${x}]);">&#10132; ${marker.jumpLink.label}</a>`;
	}

	marker.popupContent = composePopupContent(mainLabel, subLabel, description, marker.unverified);
	marker.searchLabel = composeSearchLabel(mainLabel, subLabel);
	
	delete marker.labelOverride;
	delete marker.descOverride;
}
