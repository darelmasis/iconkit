import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FileTxtIconLight as FileTxtIconLightClassic, FileTxtIconRegular as FileTxtIconRegularClassic, FileTxtIconSolid as FileTxtIconSolidClassic, FileTxtIconThin as FileTxtIconThinClassic } from "../static/classic/f.js";
import { FileTxtIconDefault as FileTxtIconDefaultDuotone, FileTxtIconLight as FileTxtIconLightDuotone, FileTxtIconRegular as FileTxtIconRegularDuotone, FileTxtIconThin as FileTxtIconThinDuotone } from "../static/duotone/f.js";
import { FileTxtIconLight as FileTxtIconLightSharp, FileTxtIconRegular as FileTxtIconRegularSharp, FileTxtIconSolid as FileTxtIconSolidSharp, FileTxtIconThin as FileTxtIconThinSharp } from "../static/sharp/f.js";
import { FileTxtIconLight as FileTxtIconLightSharpDuotone, FileTxtIconRegular as FileTxtIconRegularSharpDuotone, FileTxtIconSolid as FileTxtIconSolidSharpDuotone, FileTxtIconThin as FileTxtIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FileTxtIconLightClassic,
    "regular": FileTxtIconRegularClassic,
    "solid": FileTxtIconSolidClassic,
    "thin": FileTxtIconThinClassic,
  },
  "duotone": {
    "default": FileTxtIconDefaultDuotone,
    "light": FileTxtIconLightDuotone,
    "regular": FileTxtIconRegularDuotone,
    "thin": FileTxtIconThinDuotone,
  },
  "sharp": {
    "light": FileTxtIconLightSharp,
    "regular": FileTxtIconRegularSharp,
    "solid": FileTxtIconSolidSharp,
    "thin": FileTxtIconThinSharp,
  },
  "sharp-duotone": {
    "light": FileTxtIconLightSharpDuotone,
    "regular": FileTxtIconRegularSharpDuotone,
    "solid": FileTxtIconSolidSharpDuotone,
    "thin": FileTxtIconThinSharpDuotone,
  },
};

export const FileTxtIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
