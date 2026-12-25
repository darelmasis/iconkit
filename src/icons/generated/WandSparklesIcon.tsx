import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { WandSparklesIconLight as WandSparklesIconLightClassic, WandSparklesIconRegular as WandSparklesIconRegularClassic, WandSparklesIconSolid as WandSparklesIconSolidClassic, WandSparklesIconThin as WandSparklesIconThinClassic } from "../static/classic/w.js";
import { WandSparklesIconDefault as WandSparklesIconDefaultDuotone, WandSparklesIconLight as WandSparklesIconLightDuotone, WandSparklesIconRegular as WandSparklesIconRegularDuotone, WandSparklesIconThin as WandSparklesIconThinDuotone } from "../static/duotone/w.js";
import { WandSparklesIconLight as WandSparklesIconLightSharp, WandSparklesIconRegular as WandSparklesIconRegularSharp, WandSparklesIconSolid as WandSparklesIconSolidSharp, WandSparklesIconThin as WandSparklesIconThinSharp } from "../static/sharp/w.js";
import { WandSparklesIconLight as WandSparklesIconLightSharpDuotone, WandSparklesIconRegular as WandSparklesIconRegularSharpDuotone, WandSparklesIconSolid as WandSparklesIconSolidSharpDuotone, WandSparklesIconThin as WandSparklesIconThinSharpDuotone } from "../static/sharp-duotone/w.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": WandSparklesIconLightClassic,
    "regular": WandSparklesIconRegularClassic,
    "solid": WandSparklesIconSolidClassic,
    "thin": WandSparklesIconThinClassic,
  },
  "duotone": {
    "default": WandSparklesIconDefaultDuotone,
    "light": WandSparklesIconLightDuotone,
    "regular": WandSparklesIconRegularDuotone,
    "thin": WandSparklesIconThinDuotone,
  },
  "sharp": {
    "light": WandSparklesIconLightSharp,
    "regular": WandSparklesIconRegularSharp,
    "solid": WandSparklesIconSolidSharp,
    "thin": WandSparklesIconThinSharp,
  },
  "sharp-duotone": {
    "light": WandSparklesIconLightSharpDuotone,
    "regular": WandSparklesIconRegularSharpDuotone,
    "solid": WandSparklesIconSolidSharpDuotone,
    "thin": WandSparklesIconThinSharpDuotone,
  },
};

export const WandSparklesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
