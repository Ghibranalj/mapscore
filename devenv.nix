{ pkgs, lib, config, ... }: {
  # https://devenv.sh/languages/
  languages = {
    javascript = {
      enable = true;
      bun.enable = true;
      # bun.install.enable = true; # Automatically runs bun install
    };
    typst = { enable = true; };
  };

  # React is typically managed by `bun install`, so no explicit system package is needed.
  packages = [ pkgs.typst ];

  # See full reference at https://devenv.sh/reference/options/
}
