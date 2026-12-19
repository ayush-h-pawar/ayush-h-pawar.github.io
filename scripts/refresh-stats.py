"""Refresh public profile totals; preserve each last successful value on failure."""
import datetime,json,pathlib,re,urllib.request
ROOT=pathlib.Path(__file__).resolve().parents[1]
DEST=ROOT/'docs/stats.json'
def request(url,payload=None):
    headers={'User-Agent':'AyushPortfolio/1.0'}
    data=None
    if payload is not None:
        data=json.dumps(payload).encode();headers['Content-Type']='application/json'
    req=urllib.request.Request(url,data=data,headers=headers)
    with urllib.request.urlopen(req,timeout=25) as response:return response.read().decode()
def valid(value):
    if type(value) is not int or value<0:raise ValueError('Invalid count')
    return value
def github():
    profile=json.loads(request('https://api.github.com/users/ayush-h-pawar'))
    return valid(profile['public_repos'])
def contributions():
    html=request('https://github.com/users/ayush-h-pawar/contributions')
    match=re.search(r'([\d,]+)\s+contributions?\s+in the last year',html)
    if not match:raise ValueError('Contribution summary unavailable')
    return valid(int(match[1].replace(',','')))
def leetcode():
    data=json.loads(request('https://leetcode.com/graphql/',{'query':'query($username:String!){matchedUser(username:$username){submitStatsGlobal{acSubmissionNum{difficulty count}}}}','variables':{'username':'Ayush-H-Pawar'}}))
    stats=data['data']['matchedUser']['submitStatsGlobal']['acSubmissionNum']
    return valid(next(s['count'] for s in stats if s['difficulty']=='All'))
def main():
    data=json.loads(DEST.read_text()) if DEST.exists() else {}
    # Recover the most recently published snapshot on scheduled builds.
    try:
        previous=json.loads(request('https://ayush-h-pawar.github.io/stats.json'))
        for key,item in previous.items():
            if isinstance(item,dict) and item.get('updatedAt','')>data.get(key,{}).get('updatedAt',''):data[key]=item
    except Exception:pass
    for key,fetch in [('repositories',github),('contributions',contributions),('leetcode',leetcode)]:
        try:
            data[key]={'value':fetch(),'updatedAt':datetime.datetime.now(datetime.timezone.utc).isoformat(),'status':'ok'}
            print(key,data[key]['value'])
        except Exception as exc:
            data.setdefault(key,{'value':None,'updatedAt':None})['status']='stale'
            print('::warning::'+key+' refresh failed: '+type(exc).__name__)
    DEST.write_text(json.dumps(data,indent=2)+'\n')
if __name__=='__main__':main()
