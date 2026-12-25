import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { WreathLaurelIconLight as WreathLaurelIconLightClassic, WreathLaurelIconRegular as WreathLaurelIconRegularClassic, WreathLaurelIconSolid as WreathLaurelIconSolidClassic, WreathLaurelIconThin as WreathLaurelIconThinClassic } from "../static/classic/w.js";
import { WreathLaurelIconDefault as WreathLaurelIconDefaultDuotone, WreathLaurelIconLight as WreathLaurelIconLightDuotone, WreathLaurelIconRegular as WreathLaurelIconRegularDuotone, WreathLaurelIconThin as WreathLaurelIconThinDuotone } from "../static/duotone/w.js";
import { WreathLaurelIconLight as WreathLaurelIconLightSharp, WreathLaurelIconRegular as WreathLaurelIconRegularSharp, WreathLaurelIconSolid as WreathLaurelIconSolidSharp, WreathLaurelIconThin as WreathLaurelIconThinSharp } from "../static/sharp/w.js";
import { WreathLaurelIconLight as WreathLaurelIconLightSharpDuotone, WreathLaurelIconRegular as WreathLaurelIconRegularSharpDuotone, WreathLaurelIconSolid as WreathLaurelIconSolidSharpDuotone, WreathLaurelIconThin as WreathLaurelIconThinSharpDuotone } from "../static/sharp-duotone/w.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": WreathLaurelIconLightClassic,
    "regular": WreathLaurelIconRegularClassic,
    "solid": WreathLaurelIconSolidClassic,
    "thin": WreathLaurelIconThinClassic,
  },
  "duotone": {
    "default": WreathLaurelIconDefaultDuotone,
    "light": WreathLaurelIconLightDuotone,
    "regular": WreathLaurelIconRegularDuotone,
    "thin": WreathLaurelIconThinDuotone,
  },
  "sharp": {
    "light": WreathLaurelIconLightSharp,
    "regular": WreathLaurelIconRegularSharp,
    "solid": WreathLaurelIconSolidSharp,
    "thin": WreathLaurelIconThinSharp,
  },
  "sharp-duotone": {
    "light": WreathLaurelIconLightSharpDuotone,
    "regular": WreathLaurelIconRegularSharpDuotone,
    "solid": WreathLaurelIconSolidSharpDuotone,
    "thin": WreathLaurelIconThinSharpDuotone,
  },
};

export const WreathLaurelIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
