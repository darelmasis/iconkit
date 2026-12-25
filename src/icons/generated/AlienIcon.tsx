import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { AlienIconLight as AlienIconLightClassic, AlienIconRegular as AlienIconRegularClassic, AlienIconSolid as AlienIconSolidClassic, AlienIconThin as AlienIconThinClassic } from "../static/classic/a.js";
import { AlienIconDefault as AlienIconDefaultDuotone, AlienIconLight as AlienIconLightDuotone, AlienIconRegular as AlienIconRegularDuotone, AlienIconThin as AlienIconThinDuotone } from "../static/duotone/a.js";
import { AlienIconLight as AlienIconLightSharp, AlienIconRegular as AlienIconRegularSharp, AlienIconSolid as AlienIconSolidSharp, AlienIconThin as AlienIconThinSharp } from "../static/sharp/a.js";
import { AlienIconLight as AlienIconLightSharpDuotone, AlienIconRegular as AlienIconRegularSharpDuotone, AlienIconSolid as AlienIconSolidSharpDuotone, AlienIconThin as AlienIconThinSharpDuotone } from "../static/sharp-duotone/a.js";
import { AlienIconSolid as AlienIconSolidVellum } from "../static/vellum/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": AlienIconLightClassic,
    "regular": AlienIconRegularClassic,
    "solid": AlienIconSolidClassic,
    "thin": AlienIconThinClassic,
  },
  "duotone": {
    "default": AlienIconDefaultDuotone,
    "light": AlienIconLightDuotone,
    "regular": AlienIconRegularDuotone,
    "thin": AlienIconThinDuotone,
  },
  "sharp": {
    "light": AlienIconLightSharp,
    "regular": AlienIconRegularSharp,
    "solid": AlienIconSolidSharp,
    "thin": AlienIconThinSharp,
  },
  "sharp-duotone": {
    "light": AlienIconLightSharpDuotone,
    "regular": AlienIconRegularSharpDuotone,
    "solid": AlienIconSolidSharpDuotone,
    "thin": AlienIconThinSharpDuotone,
  },
  "vellum": {
    "solid": AlienIconSolidVellum,
  },
};

export const AlienIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
