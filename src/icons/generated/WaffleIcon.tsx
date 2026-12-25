import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { WaffleIconLight as WaffleIconLightClassic, WaffleIconRegular as WaffleIconRegularClassic, WaffleIconSolid as WaffleIconSolidClassic, WaffleIconThin as WaffleIconThinClassic } from "../static/classic/w.js";
import { WaffleIconDefault as WaffleIconDefaultDuotone, WaffleIconLight as WaffleIconLightDuotone, WaffleIconRegular as WaffleIconRegularDuotone, WaffleIconThin as WaffleIconThinDuotone } from "../static/duotone/w.js";
import { WaffleIconLight as WaffleIconLightSharp, WaffleIconRegular as WaffleIconRegularSharp, WaffleIconSolid as WaffleIconSolidSharp, WaffleIconThin as WaffleIconThinSharp } from "../static/sharp/w.js";
import { WaffleIconLight as WaffleIconLightSharpDuotone, WaffleIconRegular as WaffleIconRegularSharpDuotone, WaffleIconSolid as WaffleIconSolidSharpDuotone, WaffleIconThin as WaffleIconThinSharpDuotone } from "../static/sharp-duotone/w.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": WaffleIconLightClassic,
    "regular": WaffleIconRegularClassic,
    "solid": WaffleIconSolidClassic,
    "thin": WaffleIconThinClassic,
  },
  "duotone": {
    "default": WaffleIconDefaultDuotone,
    "light": WaffleIconLightDuotone,
    "regular": WaffleIconRegularDuotone,
    "thin": WaffleIconThinDuotone,
  },
  "sharp": {
    "light": WaffleIconLightSharp,
    "regular": WaffleIconRegularSharp,
    "solid": WaffleIconSolidSharp,
    "thin": WaffleIconThinSharp,
  },
  "sharp-duotone": {
    "light": WaffleIconLightSharpDuotone,
    "regular": WaffleIconRegularSharpDuotone,
    "solid": WaffleIconSolidSharpDuotone,
    "thin": WaffleIconThinSharpDuotone,
  },
};

export const WaffleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
