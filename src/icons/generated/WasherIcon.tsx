import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { WasherIconLight as WasherIconLightClassic, WasherIconRegular as WasherIconRegularClassic, WasherIconSolid as WasherIconSolidClassic, WasherIconThin as WasherIconThinClassic } from "../static/classic/w.js";
import { WasherIconDefault as WasherIconDefaultDuotone, WasherIconLight as WasherIconLightDuotone, WasherIconRegular as WasherIconRegularDuotone, WasherIconThin as WasherIconThinDuotone } from "../static/duotone/w.js";
import { WasherIconLight as WasherIconLightSharp, WasherIconRegular as WasherIconRegularSharp, WasherIconSolid as WasherIconSolidSharp, WasherIconThin as WasherIconThinSharp } from "../static/sharp/w.js";
import { WasherIconLight as WasherIconLightSharpDuotone, WasherIconRegular as WasherIconRegularSharpDuotone, WasherIconSolid as WasherIconSolidSharpDuotone, WasherIconThin as WasherIconThinSharpDuotone } from "../static/sharp-duotone/w.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": WasherIconLightClassic,
    "regular": WasherIconRegularClassic,
    "solid": WasherIconSolidClassic,
    "thin": WasherIconThinClassic,
  },
  "duotone": {
    "default": WasherIconDefaultDuotone,
    "light": WasherIconLightDuotone,
    "regular": WasherIconRegularDuotone,
    "thin": WasherIconThinDuotone,
  },
  "sharp": {
    "light": WasherIconLightSharp,
    "regular": WasherIconRegularSharp,
    "solid": WasherIconSolidSharp,
    "thin": WasherIconThinSharp,
  },
  "sharp-duotone": {
    "light": WasherIconLightSharpDuotone,
    "regular": WasherIconRegularSharpDuotone,
    "solid": WasherIconSolidSharpDuotone,
    "thin": WasherIconThinSharpDuotone,
  },
};

export const WasherIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
