let temperatura = prompt('inserisci la temperatrura attuale');

switch (true) {
    case temperatura <20 && temperatura >=0 :
        console.log('non ci sono più le mezze stagioni');
        break;
    case temperatura >= 30:
        console.log('lu mare , lu sole , lu ientu ');
        break;
    case temperatura < 30 && temperatura >= 20:
        console.log('mi dia una peroni sudata');
        break;
    case temperatura < 0 && temperatura >= -10:
        console.log('non è tanto il freddo quanto l\'umidità');
        break;
    case temperatura < -10:
        console.log('copriti ancora ti raffreddi');
        break;
    default:
        console.log('scelta non valida');
        break;
}