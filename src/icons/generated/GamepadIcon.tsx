import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GamepadIconRegular as GamepadIconRegularChisel } from "../static/chisel/g.js";
import { GamepadIconLight as GamepadIconLightClassic, GamepadIconRegular as GamepadIconRegularClassic, GamepadIconSolid as GamepadIconSolidClassic, GamepadIconThin as GamepadIconThinClassic } from "../static/classic/g.js";
import { GamepadIconDefault as GamepadIconDefaultDuotone, GamepadIconLight as GamepadIconLightDuotone, GamepadIconRegular as GamepadIconRegularDuotone, GamepadIconThin as GamepadIconThinDuotone } from "../static/duotone/g.js";
import { GamepadIconSolid as GamepadIconSolidEtch } from "../static/etch/g.js";
import { GamepadIconThin as GamepadIconThinGraphite } from "../static/graphite/g.js";
import { GamepadIconDuoRegular as GamepadIconDuoRegularJelly, GamepadIconFillRegular as GamepadIconFillRegularJelly, GamepadIconRegular as GamepadIconRegularJelly } from "../static/jelly/g.js";
import { GamepadIconSolid as GamepadIconSolidMosaic } from "../static/mosaic/g.js";
import { GamepadIconDuoSolid as GamepadIconDuoSolidNotdog, GamepadIconSolid as GamepadIconSolidNotdog } from "../static/notdog/g.js";
import { GamepadIconRegular as GamepadIconRegularPixel } from "../static/pixel/g.js";
import { GamepadIconLight as GamepadIconLightSharp, GamepadIconRegular as GamepadIconRegularSharp, GamepadIconSolid as GamepadIconSolidSharp, GamepadIconThin as GamepadIconThinSharp } from "../static/sharp/g.js";
import { GamepadIconLight as GamepadIconLightSharpDuotone, GamepadIconRegular as GamepadIconRegularSharpDuotone, GamepadIconSolid as GamepadIconSolidSharpDuotone, GamepadIconThin as GamepadIconThinSharpDuotone } from "../static/sharp-duotone/g.js";
import { GamepadIconDuoRegular as GamepadIconDuoRegularSlab, GamepadIconPressDuoRegular as GamepadIconPressDuoRegularSlab, GamepadIconPressRegular as GamepadIconPressRegularSlab, GamepadIconRegular as GamepadIconRegularSlab } from "../static/slab/g.js";
import { GamepadIconLight as GamepadIconLightThumbprint } from "../static/thumbprint/g.js";
import { GamepadIconSolid as GamepadIconSolidVellum } from "../static/vellum/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": GamepadIconRegularChisel,
  },
  "classic": {
    "light": GamepadIconLightClassic,
    "regular": GamepadIconRegularClassic,
    "solid": GamepadIconSolidClassic,
    "thin": GamepadIconThinClassic,
  },
  "duotone": {
    "default": GamepadIconDefaultDuotone,
    "light": GamepadIconLightDuotone,
    "regular": GamepadIconRegularDuotone,
    "thin": GamepadIconThinDuotone,
  },
  "etch": {
    "solid": GamepadIconSolidEtch,
  },
  "graphite": {
    "thin": GamepadIconThinGraphite,
  },
  "jelly": {
    "duo-regular": GamepadIconDuoRegularJelly,
    "fill-regular": GamepadIconFillRegularJelly,
    "regular": GamepadIconRegularJelly,
  },
  "mosaic": {
    "solid": GamepadIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": GamepadIconDuoSolidNotdog,
    "solid": GamepadIconSolidNotdog,
  },
  "pixel": {
    "regular": GamepadIconRegularPixel,
  },
  "sharp": {
    "light": GamepadIconLightSharp,
    "regular": GamepadIconRegularSharp,
    "solid": GamepadIconSolidSharp,
    "thin": GamepadIconThinSharp,
  },
  "sharp-duotone": {
    "light": GamepadIconLightSharpDuotone,
    "regular": GamepadIconRegularSharpDuotone,
    "solid": GamepadIconSolidSharpDuotone,
    "thin": GamepadIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": GamepadIconDuoRegularSlab,
    "press-duo-regular": GamepadIconPressDuoRegularSlab,
    "press-regular": GamepadIconPressRegularSlab,
    "regular": GamepadIconRegularSlab,
  },
  "thumbprint": {
    "light": GamepadIconLightThumbprint,
  },
  "vellum": {
    "solid": GamepadIconSolidVellum,
  },
};

export const GamepadIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
  ({ iconStyle = "classic", variant, ...props }, ref) => {
    const requestedStyle = Object.prototype.hasOwnProperty.call(sources, iconStyle)
      ? sources[iconStyle]
      : undefined;
    const selectedStyle = requestedStyle ?? sources["classic"];
    if (!selectedStyle) return null;
    const Icon = variant && Object.prototype.hasOwnProperty.call(selectedStyle, variant)
      ? selectedStyle[variant]
      : selectedStyle.regular
        ?? selectedStyle.default
        ?? Object.values(selectedStyle)[0];
    return Icon ? <Icon {...props} ref={ref} /> : null;
  },
);
