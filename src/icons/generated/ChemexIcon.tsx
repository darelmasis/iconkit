import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ChemexIconLight as ChemexIconLightClassic, ChemexIconRegular as ChemexIconRegularClassic, ChemexIconSolid as ChemexIconSolidClassic, ChemexIconThin as ChemexIconThinClassic } from "../static/classic/c.js";
import { ChemexIconDefault as ChemexIconDefaultDuotone, ChemexIconLight as ChemexIconLightDuotone, ChemexIconRegular as ChemexIconRegularDuotone, ChemexIconThin as ChemexIconThinDuotone } from "../static/duotone/c.js";
import { ChemexIconLight as ChemexIconLightSharp, ChemexIconRegular as ChemexIconRegularSharp, ChemexIconSolid as ChemexIconSolidSharp, ChemexIconThin as ChemexIconThinSharp } from "../static/sharp/c.js";
import { ChemexIconLight as ChemexIconLightSharpDuotone, ChemexIconRegular as ChemexIconRegularSharpDuotone, ChemexIconSolid as ChemexIconSolidSharpDuotone, ChemexIconThin as ChemexIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ChemexIconLightClassic,
    "regular": ChemexIconRegularClassic,
    "solid": ChemexIconSolidClassic,
    "thin": ChemexIconThinClassic,
  },
  "duotone": {
    "default": ChemexIconDefaultDuotone,
    "light": ChemexIconLightDuotone,
    "regular": ChemexIconRegularDuotone,
    "thin": ChemexIconThinDuotone,
  },
  "sharp": {
    "light": ChemexIconLightSharp,
    "regular": ChemexIconRegularSharp,
    "solid": ChemexIconSolidSharp,
    "thin": ChemexIconThinSharp,
  },
  "sharp-duotone": {
    "light": ChemexIconLightSharpDuotone,
    "regular": ChemexIconRegularSharpDuotone,
    "solid": ChemexIconSolidSharpDuotone,
    "thin": ChemexIconThinSharpDuotone,
  },
};

export const ChemexIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
