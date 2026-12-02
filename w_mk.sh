#!/bin/bash
# usage: w_mk.sh w_slug  -> body.js = extra libs + main.js
d=$1; shift
{ for f in "$@"; do cat $f; echo; done; cat $d/main.js; } > $d/body.js
