net use "\\10.8.0.1\share" /delete 
cmdkey /add:10.8.0.1 /usr:"<username>" /pass:"<password>"
net use * "\\10.8.0.1\share"

%SystemRoot%\explorer.exe "\\10.8.0.1\share"
