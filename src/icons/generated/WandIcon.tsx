import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { WandIconLight as WandIconLightClassic, WandIconRegular as WandIconRegularClassic, WandIconSolid as WandIconSolidClassic, WandIconThin as WandIconThinClassic } from "../static/classic/w.js";
import { WandIconDefault as WandIconDefaultDuotone, WandIconLight as WandIconLightDuotone, WandIconRegular as WandIconRegularDuotone, WandIconThin as WandIconThinDuotone } from "../static/duotone/w.js";
import { WandIconLight as WandIconLightSharp, WandIconRegular as WandIconRegularSharp, WandIconSolid as WandIconSolidSharp, WandIconThin as WandIconThinSharp } from "../static/sharp/w.js";
import { WandIconLight as WandIconLightSharpDuotone, WandIconRegular as WandIconRegularSharpDuotone, WandIconSolid as WandIconSolidSharpDuotone, WandIconThin as WandIconThinSharpDuotone } from "../static/sharp-duotone/w.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": WandIconLightClassic,
    "regular": WandIconRegularClassic,
    "solid": WandIconSolidClassic,
    "thin": WandIconThinClassic,
  },
  "duotone": {
    "default": WandIconDefaultDuotone,
    "light": WandIconLightDuotone,
    "regular": WandIconRegularDuotone,
    "thin": WandIconThinDuotone,
  },
  "sharp": {
    "light": WandIconLightSharp,
    "regular": WandIconRegularSharp,
    "solid": WandIconSolidSharp,
    "thin": WandIconThinSharp,
  },
  "sharp-duotone": {
    "light": WandIconLightSharpDuotone,
    "regular": WandIconRegularSharpDuotone,
    "solid": WandIconSolidSharpDuotone,
    "thin": WandIconThinSharpDuotone,
  },
};

export const WandIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
