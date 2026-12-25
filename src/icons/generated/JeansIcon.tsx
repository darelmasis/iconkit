import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { JeansIconLight as JeansIconLightClassic, JeansIconRegular as JeansIconRegularClassic, JeansIconSolid as JeansIconSolidClassic, JeansIconThin as JeansIconThinClassic } from "../static/classic/j.js";
import { JeansIconDefault as JeansIconDefaultDuotone, JeansIconLight as JeansIconLightDuotone, JeansIconRegular as JeansIconRegularDuotone, JeansIconThin as JeansIconThinDuotone } from "../static/duotone/j.js";
import { JeansIconLight as JeansIconLightSharp, JeansIconRegular as JeansIconRegularSharp, JeansIconSolid as JeansIconSolidSharp, JeansIconThin as JeansIconThinSharp } from "../static/sharp/j.js";
import { JeansIconLight as JeansIconLightSharpDuotone, JeansIconRegular as JeansIconRegularSharpDuotone, JeansIconSolid as JeansIconSolidSharpDuotone, JeansIconThin as JeansIconThinSharpDuotone } from "../static/sharp-duotone/j.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": JeansIconLightClassic,
    "regular": JeansIconRegularClassic,
    "solid": JeansIconSolidClassic,
    "thin": JeansIconThinClassic,
  },
  "duotone": {
    "default": JeansIconDefaultDuotone,
    "light": JeansIconLightDuotone,
    "regular": JeansIconRegularDuotone,
    "thin": JeansIconThinDuotone,
  },
  "sharp": {
    "light": JeansIconLightSharp,
    "regular": JeansIconRegularSharp,
    "solid": JeansIconSolidSharp,
    "thin": JeansIconThinSharp,
  },
  "sharp-duotone": {
    "light": JeansIconLightSharpDuotone,
    "regular": JeansIconRegularSharpDuotone,
    "solid": JeansIconSolidSharpDuotone,
    "thin": JeansIconThinSharpDuotone,
  },
};

export const JeansIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
