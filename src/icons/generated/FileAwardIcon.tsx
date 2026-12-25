import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FileAwardIconLight as FileAwardIconLightClassic, FileAwardIconRegular as FileAwardIconRegularClassic, FileAwardIconSolid as FileAwardIconSolidClassic, FileAwardIconThin as FileAwardIconThinClassic } from "../static/classic/f.js";
import { FileAwardIconDefault as FileAwardIconDefaultDuotone, FileAwardIconLight as FileAwardIconLightDuotone, FileAwardIconRegular as FileAwardIconRegularDuotone, FileAwardIconThin as FileAwardIconThinDuotone } from "../static/duotone/f.js";
import { FileAwardIconLight as FileAwardIconLightSharp, FileAwardIconRegular as FileAwardIconRegularSharp, FileAwardIconSolid as FileAwardIconSolidSharp, FileAwardIconThin as FileAwardIconThinSharp } from "../static/sharp/f.js";
import { FileAwardIconLight as FileAwardIconLightSharpDuotone, FileAwardIconRegular as FileAwardIconRegularSharpDuotone, FileAwardIconSolid as FileAwardIconSolidSharpDuotone, FileAwardIconThin as FileAwardIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FileAwardIconLightClassic,
    "regular": FileAwardIconRegularClassic,
    "solid": FileAwardIconSolidClassic,
    "thin": FileAwardIconThinClassic,
  },
  "duotone": {
    "default": FileAwardIconDefaultDuotone,
    "light": FileAwardIconLightDuotone,
    "regular": FileAwardIconRegularDuotone,
    "thin": FileAwardIconThinDuotone,
  },
  "sharp": {
    "light": FileAwardIconLightSharp,
    "regular": FileAwardIconRegularSharp,
    "solid": FileAwardIconSolidSharp,
    "thin": FileAwardIconThinSharp,
  },
  "sharp-duotone": {
    "light": FileAwardIconLightSharpDuotone,
    "regular": FileAwardIconRegularSharpDuotone,
    "solid": FileAwardIconSolidSharpDuotone,
    "thin": FileAwardIconThinSharpDuotone,
  },
};

export const FileAwardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
