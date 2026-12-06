RESUME_PDF_LIST := devops-sre-pdf-ru devops-sre-pdf-en \
	sre-support-engineer-en \
	sre-support-engineer-ru
THEME_REPO := https://github.com/ObserverOfTime/jsonresume-theme-relaxed
THEME_REF := 9bf686c4239a05c85fe3ac18615918462c5729f4
THEME_DIR := jsonresume-theme-relaxed
THEME_ICON_PATCH := patches/jsonresume-theme-relaxed-local-icons.patch
THEME_FONT_PATCH := patches/jsonresume-theme-relaxed-font.patch
# Node 26 dropped the Intl.Locale textInfo getter that the theme template reads.
THEME_INTL_PATCH := patches/jsonresume-theme-relaxed-intl-text-info.patch
# extract-zip's yauzl 2.x stops after a few entries on Node 26, so puppeteer's
# postinstall leaves Chromium half-unpacked (no icudtl.dat) and it never starts.
YAUZL_OVERRIDE := ^3.2.0

clean:
	rm -rfv ../frontend/resume.html
	rm -rfv jsonresume-theme-relaxed

.build-pdf:
	if [ ! -d "$(THEME_DIR)" ]; then \
		git clone "$(THEME_REPO)" "$(THEME_DIR)"; \
	fi
	cd $(THEME_DIR) && git fetch origin && git checkout $(THEME_REF) &&\
	patch -p1 --forward < ../$(THEME_ICON_PATCH) &&\
	patch -p1 --forward < ../$(THEME_FONT_PATCH) &&\
	patch -p1 --forward < ../$(THEME_INTL_PATCH) &&\
	npm pkg set overrides.yauzl='$(YAUZL_OVERRIDE)' &&\
	npm install && npm add ts-node@v9.1 typescript@4.6.4 &&\
	cp ../src/pdf/i18n-ru.json ./i18n/ru.json -v &&\
    for a in $(RESUME_PDF_LIST); do \
        npx ts-node ../src/pdf/$${a}.ts > resume.json &&\
		npm run build -- ../artifacts/sergei-chukh-resume-$${a}.pdf &&\
		test -s ../artifacts/sergei-chukh-resume-$${a}.pdf || exit 1; \
    done

dev-build-website-resume:
	yarn tsx ./resume/build-website-resume.ts
	cp artifacts/resume.html ../frontend/resume.html

build-pdf: clean .build-pdf
