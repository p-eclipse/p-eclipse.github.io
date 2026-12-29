"""Report D04 work differences after aligning complete lock sequences."""
import csv,json,sys
from pathlib import Path
root = Path(sys.argv[1])
for a,b in [('s1','s2'),('s2','s3'),('s3','s4')]:
    worst = 0
    with (root/(a+'.csv')).open() as left, (root/(b+'.csv')).open() as right:
        for n,(i,j) in enumerate(zip(csv.reader(left),csv.reader(right)),1):
            assert int(i[0])==int(j[0])==n
            assert float(i[2])>0 and float(j[2])>0
            worst=max(worst,abs(float(i[2])/float(j[2])-1))
            if n==2: first=(float(i[1]),float(j[1]))
            if n%2==0: end=(float(i[1]),float(j[1]))
        ppm=abs((end[0]-first[0])/(end[1]-first[1])-1)*1e6
    print(json.dumps(dict(pair=[a,b],matched=n,period_ppm=ppm,max_work_percent=worst*100)))
