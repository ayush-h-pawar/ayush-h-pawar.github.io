from PIL import Image, ImageDraw, ImageFont, ImageOps
from pathlib import Path
import subprocess, tempfile, shutil
root=Path(__file__).resolve().parents[1]; a=root/'docs/assets'; tmp=Path(tempfile.mkdtemp(prefix='portfolio-reel-'))
font=str(a/'manrope.ttf')
bold=str(a/'manrope-bold.ttf')
W,H=1280,720
scenes=[('office.webp','AYUSH PAWAR','Java at the core.','Former intern at Bharat Forge Limited, Pune'),('aeroclick.webp','AEROCLICK','Control, reimagined.','Gesture-powered human-computer interaction'),('expense-dashboard.webp','JAVA + SPRING BOOT','Everyday problems.','Thoughtful full-stack solutions.'),('sign-language.webp','APPLIED AI','Technology that connects.','Hand gestures. Text. Speech.'),('office.webp','LET\'S BUILD SOMETHING','Code with purpose.','ayushhpawar0505@gmail.com')]
for i,(asset,label,title,subtitle) in enumerate(scenes):
 canvas=Image.new('RGB',(W,H),'#101715')
 if i in [0,4]:
  im=ImageOps.fit(Image.open(a/asset).convert('RGB'),(W,H));canvas.paste(im)
  shade=Image.new('RGBA',(W,H));d=ImageDraw.Draw(shade)
  for x in range(W):d.line((x,0,x,H),fill=(12,22,16,int(240-160*x/W)))
  canvas=Image.alpha_composite(canvas.convert('RGBA'),shade).convert('RGB')
  tx,ty=70,300
 else:
  im=Image.open(a/asset).convert('RGB');im.thumbnail((760,510));canvas.paste(im,(490+(760-im.width)//2,100+(510-im.height)//2));tx,ty=50,290
 d=ImageDraw.Draw(canvas);d.text((tx,ty-90),label,font=ImageFont.truetype(bold,17),fill='#dfb28f')
 words=title.split();lines=[];line=''
 maxwidth=700 if i in [0,4] else 405
 for word in words:
  test=(line+' '+word).strip()
  if d.textlength(test,font=ImageFont.truetype(font,54))>maxwidth and line:lines.append(line);line=word
  else:line=test
 lines.append(line)
 for j,line in enumerate(lines):d.text((tx,ty+j*65),line,font=ImageFont.truetype(font,54),fill='#f2f2e9')
 # Wrap subtitle so it never crosses the project preview.
 words=subtitle.split();lines2=[];line=''
 for word in words:
  test=(line+' '+word).strip()
  if d.textlength(test,font=ImageFont.truetype(font,19))>maxwidth and line:lines2.append(line);line=word
  else:line=test
 lines2.append(line)
 for j,line in enumerate(lines2):d.text((tx,ty+len(lines)*65+30+j*28),line,font=ImageFont.truetype(font,19),fill='#c3cfc4')
 d.line((50,650,1230,650),fill='#6c786c',width=1);d.text((50,675),'AYUSH PAWAR  /  SELECTED WORK',font=ImageFont.truetype(font,12),fill='#c4c9bd');d.text((1140,675),f'{i+1} / 5',font=ImageFont.truetype(font,12),fill='#c4c9bd')
 frame=tmp/f'scene-{i}.png';canvas.save(frame)
 subprocess.run(['ffmpeg','-y','-loglevel','error','-loop','1','-i',str(frame),'-vf',"zoompan=z='min(zoom+0.00015,1.02)':x='iw/2-iw/zoom/2':y='ih/2-ih/zoom/2':d=100:s=1280x720:fps=25,fade=t=in:st=0:d=0.35,fade=t=out:st=3.65:d=0.35",'-t','4','-c:v','libx264','-preset','fast','-crf','23','-pix_fmt','yuv420p',str(tmp/f'scene-{i}.mp4')],check=True)
(tmp/'concat.txt').write_text('\n'.join("file '"+str(tmp/f'scene-{i}.mp4')+"'" for i in range(5)))
subprocess.run(['ffmpeg','-y','-loglevel','error','-f','concat','-safe','0','-i',str(tmp/'concat.txt'),'-c','copy','-movflags','+faststart',str(a/'ayush-introduction.mp4')],check=True)
shutil.rmtree(tmp)
print('Created 20-second introduction:',(a/'ayush-introduction.mp4').stat().st_size,'bytes')
