import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { WreathIconLight as WreathIconLightClassic, WreathIconRegular as WreathIconRegularClassic, WreathIconSolid as WreathIconSolidClassic, WreathIconThin as WreathIconThinClassic } from "../static/classic/w.js";
import { WreathIconDefault as WreathIconDefaultDuotone, WreathIconLight as WreathIconLightDuotone, WreathIconRegular as WreathIconRegularDuotone, WreathIconThin as WreathIconThinDuotone } from "../static/duotone/w.js";
import { WreathIconLight as WreathIconLightSharp, WreathIconRegular as WreathIconRegularSharp, WreathIconSolid as WreathIconSolidSharp, WreathIconThin as WreathIconThinSharp } from "../static/sharp/w.js";
import { WreathIconLight as WreathIconLightSharpDuotone, WreathIconRegular as WreathIconRegularSharpDuotone, WreathIconSolid as WreathIconSolidSharpDuotone, WreathIconThin as WreathIconThinSharpDuotone } from "../static/sharp-duotone/w.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": WreathIconLightClassic,
    "regular": WreathIconRegularClassic,
    "solid": WreathIconSolidClassic,
    "thin": WreathIconThinClassic,
  },
  "duotone": {
    "default": WreathIconDefaultDuotone,
    "light": WreathIconLightDuotone,
    "regular": WreathIconRegularDuotone,
    "thin": WreathIconThinDuotone,
  },
  "sharp": {
    "light": WreathIconLightSharp,
    "regular": WreathIconRegularSharp,
    "solid": WreathIconSolidSharp,
    "thin": WreathIconThinSharp,
  },
  "sharp-duotone": {
    "light": WreathIconLightSharpDuotone,
    "regular": WreathIconRegularSharpDuotone,
    "solid": WreathIconSolidSharpDuotone,
    "thin": WreathIconThinSharpDuotone,
  },
};

export const WreathIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
