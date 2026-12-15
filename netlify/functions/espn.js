exports.handler = async (event) => {
    const { leagueId, year = '2026' } = event.queryStringParameters || {};
    if (!leagueId || !/^\d+$/.test(leagueId)) {
      return { statusCode: 400, body: JSON.stringify({ error: 'Valid numeric leagueId required' }) };
    }
    const url = `https://lm-api-reads.fantasy.espn.com/apis/v3/games/ffl/seasons/${year}/segments/0/leagues/${leagueId}?view=mTeam&view=mMatchup&view=mSettings`;
    try {
      const res = await fetch(url, { headers: { Accept: 'application/json' } });
      const text = await res.text();
      return {
        statusCode: res.status,
        headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
        body: text
      };
    } catch (err) {
      return { statusCode: 502, body: JSON.stringify({ error: err.message }) };
    }
  };
