// O fuso horário basta para saber o hemisfério, sem pedir a localização.
const SOUTH = new RegExp([
    '^(Australia|Antarctica|Brazil|Chile)/',
    '^America/(Araguaina|Argentina|Asuncion|Bahia|Belem|Buenos_Aires|Campo_Grande|Catamarca|Cordoba|Coyhaique|Cuiaba'
        + '|Eirunepe|Fortaleza|Guayaquil|Jujuy|La_Paz|Lima|Maceio|Manaus|Mendoza|Montevideo|Noronha|Porto_Acre'
        + '|Porto_Velho|Punta_Arenas|Recife|Rio_Branco|Rosario|Santarem|Santiago|Sao_Paulo)',
    '^Africa/(Blantyre|Bujumbura|Dar_es_Salaam|Gaborone|Harare|Johannesburg|Kigali|Kinshasa|Luanda|Lubumbashi|Lusaka'
        + '|Maputo|Maseru|Mbabane|Nairobi|Windhoek)$',
    '^Asia/(Dili|Jakarta|Jayapura|Makassar)$',
    '^Atlantic/(South_Georgia|St_Helena|Stanley)$',
    '^Indian/(Antananarivo|Comoro|Mauritius|Mayotte|Reunion)$',
    '^Pacific/(Apia|Auckland|Chatham|Easter|Efate|Fiji|Guadalcanal|Noumea|Pago_Pago|Port_Moresby|Rarotonga|Tahiti|Tongatapu)$',
].join('|'));

const NORTH_SEASONS = ['winter', 'spring', 'summer', 'autumn'];

export function seasonOf(date, zone = Intl.DateTimeFormat().resolvedOptions().timeZone) {
    const day = (date.getMonth() + 1) * 100 + date.getDate();
    const north = day >= 1221 || day < 320 ? 0 : day < 621 ? 1 : day < 922 ? 2 : 3;
    return NORTH_SEASONS[(north + (SOUTH.test(zone ?? '') ? 2 : 0)) % 4];
}
