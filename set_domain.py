# ใช้: python3 set_domain.py https://www.massdyna.co.th
import sys,glob
d=sys.argv[1].rstrip("/")
for f in glob.glob("*.html")+["sitemap.xml","robots.txt"]:
    s=open(f,encoding="utf-8").read().replace("https://YOUR-DOMAIN",d);open(f,"w",encoding="utf-8").write(s)
print("done:",d)
