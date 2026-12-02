# U3DA

## Github pages
__Copia os arquuvos da dist para a branch gh-pages__
*Tirar dist de git.ignore

git subtree push --prefix dist origin gh-pages

__Se comecar a dar muito erro por conta do historico do git, cria outra branh e referencia ela la em sites:__
sites: https://github.com/uedarap/clinicas-cavalcante-lading/settings/pages

git subtree push --prefix dist origin gh-pages2

## Componentes interessantes
### Campanhas
Crie camapnhas q sao atualizadas automaticamente todo mes, é so atualziar o json com os dados q irao aparecer.
Ex: id=modalCampanha


centromedicocavalcante.com.br

## Acessar o via clinica saude em DEV
http://localhost:5173/src/views/via-saude/index.html