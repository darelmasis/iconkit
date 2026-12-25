import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { WheatAltIconLight as WheatAltIconLightClassic, WheatAltIconRegular as WheatAltIconRegularClassic, WheatAltIconSolid as WheatAltIconSolidClassic, WheatAltIconThin as WheatAltIconThinClassic } from "../static/classic/w.js";
import { WheatAltIconDefault as WheatAltIconDefaultDuotone, WheatAltIconLight as WheatAltIconLightDuotone, WheatAltIconRegular as WheatAltIconRegularDuotone, WheatAltIconThin as WheatAltIconThinDuotone } from "../static/duotone/w.js";
import { WheatAltIconLight as WheatAltIconLightSharp, WheatAltIconRegular as WheatAltIconRegularSharp, WheatAltIconSolid as WheatAltIconSolidSharp, WheatAltIconThin as WheatAltIconThinSharp } from "../static/sharp/w.js";
import { WheatAltIconLight as WheatAltIconLightSharpDuotone, WheatAltIconRegular as WheatAltIconRegularSharpDuotone, WheatAltIconSolid as WheatAltIconSolidSharpDuotone, WheatAltIconThin as WheatAltIconThinSharpDuotone } from "../static/sharp-duotone/w.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": WheatAltIconLightClassic,
    "regular": WheatAltIconRegularClassic,
    "solid": WheatAltIconSolidClassic,
    "thin": WheatAltIconThinClassic,
  },
  "duotone": {
    "default": WheatAltIconDefaultDuotone,
    "light": WheatAltIconLightDuotone,
    "regular": WheatAltIconRegularDuotone,
    "thin": WheatAltIconThinDuotone,
  },
  "sharp": {
    "light": WheatAltIconLightSharp,
    "regular": WheatAltIconRegularSharp,
    "solid": WheatAltIconSolidSharp,
    "thin": WheatAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": WheatAltIconLightSharpDuotone,
    "regular": WheatAltIconRegularSharpDuotone,
    "solid": WheatAltIconSolidSharpDuotone,
    "thin": WheatAltIconThinSharpDuotone,
  },
};

export const WheatAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
