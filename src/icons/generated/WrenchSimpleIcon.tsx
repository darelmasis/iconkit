import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { WrenchSimpleIconLight as WrenchSimpleIconLightClassic, WrenchSimpleIconRegular as WrenchSimpleIconRegularClassic, WrenchSimpleIconSolid as WrenchSimpleIconSolidClassic, WrenchSimpleIconThin as WrenchSimpleIconThinClassic } from "../static/classic/w.js";
import { WrenchSimpleIconDefault as WrenchSimpleIconDefaultDuotone, WrenchSimpleIconLight as WrenchSimpleIconLightDuotone, WrenchSimpleIconRegular as WrenchSimpleIconRegularDuotone, WrenchSimpleIconThin as WrenchSimpleIconThinDuotone } from "../static/duotone/w.js";
import { WrenchSimpleIconLight as WrenchSimpleIconLightSharp, WrenchSimpleIconRegular as WrenchSimpleIconRegularSharp, WrenchSimpleIconSolid as WrenchSimpleIconSolidSharp, WrenchSimpleIconThin as WrenchSimpleIconThinSharp } from "../static/sharp/w.js";
import { WrenchSimpleIconLight as WrenchSimpleIconLightSharpDuotone, WrenchSimpleIconRegular as WrenchSimpleIconRegularSharpDuotone, WrenchSimpleIconSolid as WrenchSimpleIconSolidSharpDuotone, WrenchSimpleIconThin as WrenchSimpleIconThinSharpDuotone } from "../static/sharp-duotone/w.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": WrenchSimpleIconLightClassic,
    "regular": WrenchSimpleIconRegularClassic,
    "solid": WrenchSimpleIconSolidClassic,
    "thin": WrenchSimpleIconThinClassic,
  },
  "duotone": {
    "default": WrenchSimpleIconDefaultDuotone,
    "light": WrenchSimpleIconLightDuotone,
    "regular": WrenchSimpleIconRegularDuotone,
    "thin": WrenchSimpleIconThinDuotone,
  },
  "sharp": {
    "light": WrenchSimpleIconLightSharp,
    "regular": WrenchSimpleIconRegularSharp,
    "solid": WrenchSimpleIconSolidSharp,
    "thin": WrenchSimpleIconThinSharp,
  },
  "sharp-duotone": {
    "light": WrenchSimpleIconLightSharpDuotone,
    "regular": WrenchSimpleIconRegularSharpDuotone,
    "solid": WrenchSimpleIconSolidSharpDuotone,
    "thin": WrenchSimpleIconThinSharpDuotone,
  },
};

export const WrenchSimpleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
