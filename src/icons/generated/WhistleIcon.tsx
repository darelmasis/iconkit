import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { WhistleIconLight as WhistleIconLightClassic, WhistleIconRegular as WhistleIconRegularClassic, WhistleIconSolid as WhistleIconSolidClassic, WhistleIconThin as WhistleIconThinClassic } from "../static/classic/w.js";
import { WhistleIconDefault as WhistleIconDefaultDuotone, WhistleIconLight as WhistleIconLightDuotone, WhistleIconRegular as WhistleIconRegularDuotone, WhistleIconThin as WhistleIconThinDuotone } from "../static/duotone/w.js";
import { WhistleIconLight as WhistleIconLightSharp, WhistleIconRegular as WhistleIconRegularSharp, WhistleIconSolid as WhistleIconSolidSharp, WhistleIconThin as WhistleIconThinSharp } from "../static/sharp/w.js";
import { WhistleIconLight as WhistleIconLightSharpDuotone, WhistleIconRegular as WhistleIconRegularSharpDuotone, WhistleIconSolid as WhistleIconSolidSharpDuotone, WhistleIconThin as WhistleIconThinSharpDuotone } from "../static/sharp-duotone/w.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": WhistleIconLightClassic,
    "regular": WhistleIconRegularClassic,
    "solid": WhistleIconSolidClassic,
    "thin": WhistleIconThinClassic,
  },
  "duotone": {
    "default": WhistleIconDefaultDuotone,
    "light": WhistleIconLightDuotone,
    "regular": WhistleIconRegularDuotone,
    "thin": WhistleIconThinDuotone,
  },
  "sharp": {
    "light": WhistleIconLightSharp,
    "regular": WhistleIconRegularSharp,
    "solid": WhistleIconSolidSharp,
    "thin": WhistleIconThinSharp,
  },
  "sharp-duotone": {
    "light": WhistleIconLightSharpDuotone,
    "regular": WhistleIconRegularSharpDuotone,
    "solid": WhistleIconSolidSharpDuotone,
    "thin": WhistleIconThinSharpDuotone,
  },
};

export const WhistleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
