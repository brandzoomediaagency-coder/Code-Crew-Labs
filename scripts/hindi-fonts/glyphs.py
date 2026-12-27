# Which glyphs the Hindi page really needs: its own words, plus the joins common in shop names.
import glob,os,re,sys,uharfbuzz as hb
from fontTools.ttLib import TTFont
src=open(os.path.join(os.path.dirname(__file__),'../../src/content/hindi.ts'),encoding='utf8').read()
words=set(re.findall(r'[\u0900-\u097f\u200c\u200d]+',src))
extra='भक्तिनगरी हिन्दी पता बदल गया'.split()
C='क ख ग घ ङ च छ ज झ ञ ट ठ ड ढ ण त थ द ध न प फ ब भ म य र ल व श ष स ह क़ ख़ ग़ ज़ ड़ ढ़ फ़ ळ'.split()
M=['','ा','ि','ी','ु','ू','ृ','े','ै','ो','ौ','ं','ः','ँ','ॅ','ॉ','ें','ों','ीं','ैं','ौं','िं','्']
V='अ आ इ ई उ ऊ ऋ ए ऐ ओ औ ऑ ऍ अं अः आँ ॐ । ॥ ० १ २ ३ ४ ५ ६ ७ ८ ९ ऽ ॰'.split()
corpus=set(words)|set(extra)|set(V)|{c+m for c in C for m in M}
corpus|={'र्'+c+m for c in C for m in ('','ा','ि','ी','े','ो','ं')}|{c+'्र'+m for c in C for m in ('','ा','ि','ी','ु','ू','े','ो')}
corpus|={c+'्य'+m for c in C for m in ('','ा','ो')}|{c+'्व'+m for c in C for m in ('','ा','ी')}
# half letters, so every other join can still be written
corpus|={c+'्'+d for c in C for d in ('त','म','ल')}
corpus|=set('क्ष ज्ञ त्र श्र क्त त्त द्द द्ध द्य द्व द्म द्र द्भ ट्ट ट्ठ ड्ड ड्ढ ठ्ठ न्न प्त ल्ल च्च ज्ज श्च श्व ष्ट ष्ठ ष्ण स्त स्थ स्त्र स्न स्प ह्म ह्य ह्न ह्ल ह्व ह्र ह्ण ङ्क ङ्ग ञ्च ञ्ज ण्ड ण्ट न्द न्ध न्त न्म न्य म्प म्ब म्म क्क ग्ग ब्ब प्प व्व स्स ल्क ब्द ट्र ड्र रु रू हृ दृ शृ लक्ष्मी क्ष्म कृष्ण विष्णु राष्ट्र'.split())
def used(path,loc):
    f=hb.Font(hb.Face(hb.Blob.from_file_path(path))); 
    if loc: f.set_variations(loc)
    out=set(); bad=[]
    for w in corpus:
        b=hb.Buffer(); b.add_str(w); b.guess_segment_properties(); go=[];b.set_message_func(lambda m: (go.append(1) if 'GSUB' in m else None, out.update(i.codepoint for i in b.glyph_infos) if go else None, True)[2]); hb.shape(f,b,{})
        g=[i.codepoint for i in b.glyph_infos]; out|=set(g)
        if 0 in g and w in words: bad.append(w)
    return out,bad
def h1words():
    m=re.search(r'h1: \[(.*?)\]',src).group(1); return set(re.findall(r'[\u0900-\u097f]+',m))
def signwords():
    here=os.path.dirname(__file__); files=glob.glob(os.path.join(here,'../../src/components/market/*.tsx'))+[os.path.join(here,'../../src/content/elements.ts')]
    return set(w for f in files for w in re.findall(r'[\u0900-\u097f]+',open(f,encoding='utf8').read()))
if __name__=='__main__':
    path=sys.argv[1]
    if len(sys.argv)>2 and sys.argv[2]=='h1': words=h1words(); corpus=words
    if len(sys.argv)>2 and sys.argv[2]=='signs': words=signwords(); corpus=words; print(' '.join(sorted(words)),file=sys.stderr)
    g,bad=used(path,None); names=TTFont(path).getGlyphOrder(); print(len(g),"glyphs; missing",len(bad),bad[:5],file=sys.stderr); print(','.join(names[i] for i in sorted(g)))
