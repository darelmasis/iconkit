import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BrailleIconLight as BrailleIconLightClassic, BrailleIconRegular as BrailleIconRegularClassic, BrailleIconSolid as BrailleIconSolidClassic, BrailleIconThin as BrailleIconThinClassic } from "../static/classic/b.js";
import { BrailleIconDefault as BrailleIconDefaultDuotone, BrailleIconLight as BrailleIconLightDuotone, BrailleIconRegular as BrailleIconRegularDuotone, BrailleIconThin as BrailleIconThinDuotone } from "../static/duotone/b.js";
import { BrailleIconLight as BrailleIconLightSharp, BrailleIconRegular as BrailleIconRegularSharp, BrailleIconSolid as BrailleIconSolidSharp, BrailleIconThin as BrailleIconThinSharp } from "../static/sharp/b.js";
import { BrailleIconLight as BrailleIconLightSharpDuotone, BrailleIconRegular as BrailleIconRegularSharpDuotone, BrailleIconSolid as BrailleIconSolidSharpDuotone, BrailleIconThin as BrailleIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BrailleIconLightClassic,
    "regular": BrailleIconRegularClassic,
    "solid": BrailleIconSolidClassic,
    "thin": BrailleIconThinClassic,
  },
  "duotone": {
    "default": BrailleIconDefaultDuotone,
    "light": BrailleIconLightDuotone,
    "regular": BrailleIconRegularDuotone,
    "thin": BrailleIconThinDuotone,
  },
  "sharp": {
    "light": BrailleIconLightSharp,
    "regular": BrailleIconRegularSharp,
    "solid": BrailleIconSolidSharp,
    "thin": BrailleIconThinSharp,
  },
  "sharp-duotone": {
    "light": BrailleIconLightSharpDuotone,
    "regular": BrailleIconRegularSharpDuotone,
    "solid": BrailleIconSolidSharpDuotone,
    "thin": BrailleIconThinSharpDuotone,
  },
};

export const BrailleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
